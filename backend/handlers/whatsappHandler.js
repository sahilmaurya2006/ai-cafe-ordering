const { buildMenuText, findItemBySelection } = require('../services/menu');
const { getTopSuggestionsFromText } = require('../services/suggestionEngine');
const Order = require('../models/Order');
const Session = require('../models/Session');

async function getOrCreateSession(user, table) {
  let session = await Session.findOne({ user });

  if (!session) {
    session = await Session.create({
      user,
      table: table || 1,
      cart: []
    });
  }

  if (table && session.table !== table) {
    session.table = table;
    await session.save();
  }

  return session;
}

function cartTotal(cart) {
  return cart.reduce((sum, item) => sum + item.qty * item.price, 0);
}

function formatCart(cart) {
  const lines = ['🛒 Your Cart:'];

  cart.forEach((item) => {
    lines.push(`${item.qty} × ${item.item} — ₹${item.qty * item.price}`);
  });

  lines.push(`\nTotal: ₹${cartTotal(cart)}`);
  lines.push('\nType *confirm* to place order');
  lines.push('Type *cancel* to clear cart');

  return lines.join('\n');
}

function parseItem(text) {
  const qtyMatch = text.match(/(\d+)/);
  const qty = qtyMatch ? parseInt(qtyMatch[1]) : 1;

  const itemText = text.replace(/\d+/g, '').trim();

  return { qty, itemText };
}

async function addToCart(session, item, qty) {
  const existing = session.cart.find((c) => c.item === item.name);

  if (existing) {
    existing.qty += qty;
  } else {
    session.cart.push({
      item: item.name,
      qty,
      price: item.price
    });
  }

  await session.save();
}

async function handleIncomingMessage({ from, body, table }) {
  const text = (body || '').trim();
  const normalized = text.toLowerCase();

  if (!text) {
    return 'Type *menu* to see items.';
  }

  const session = await getOrCreateSession(from, table);

  // Detect QR table start
if (normalized.startsWith("start table")) {
  const match = normalized.match(/start table (\d+)/);

  if (match) {
    const tableNumber = parseInt(match[1]);

    const session = await getOrCreateSession(from, tableNumber);

    session.table = tableNumber;
    await session.save();

    return `☕ Welcome!\nYou are ordering from *Table ${tableNumber}*.\n\nType *menu* to see items.`;
  }
}

  // ---- Greeting ----
  if (['hi', 'hello', 'start'].includes(normalized)) {
    return (
      '☕ Welcome to our Café!\n\n' +
      'Type *menu* to see items\n' +
      'Type item name to order\n' +
      'Type *cart* to view cart'
    );
  }

  // ---- Menu ----
  if (normalized === 'menu' || normalized === '1') {
    return buildMenuText();
  }

  // ---- Cart ----
  if (normalized === 'cart') {
    if (!session.cart.length) return 'Your cart is empty.';
    return formatCart(session.cart);
  }

  // ---- Cancel Cart ----
  if (normalized === 'cancel') {
    session.cart = [];
    await session.save();
    return 'Cart cleared.';
  }

  // ---- Confirm Order ----
  if (normalized === 'confirm') {
    if (!session.cart.length) {
      return 'Your cart is empty.';
    }

    const total = cartTotal(session.cart);

    const items = session.cart.map(entry => ({
      name: entry.item,
      qty: entry.qty,
      price: entry.price
    }));
    
    const order = await Order.create({
      orderNumber: Date.now(),
      table: session.table,
      items,
      total,
      status: "pending"
    });

    session.cart = [];
    await session.save();

    return (
      `✅ Order placed!\n\n` +
      `Order #${order.orderNumber}\n` +
      `Table: ${order.table}\n` +
      `Total: ₹${order.total}\n\n` +
      `Status: Pending`
    );
  }

  // ---- Parse Item ----
  const { qty, itemText } = parseItem(text);

  let item = findItemBySelection(itemText);

  if (item) {
    await addToCart(session, item, qty);

    return (
      `Added ${qty} × ${item.name} to cart.\n\n` +
      `Type *cart* to review order\n` +
      `Type *confirm* to place order`
    );
  }

  // ---- AI Suggestions ----
  const suggestions = getTopSuggestionsFromText(text, 3);

  if (suggestions.length) {
    const lines = ['🤖 Did you mean:'];

    suggestions.forEach((s, i) => {
      lines.push(`${i + 1}. ${s.name}`);
    });

    lines.push('\nReply with item name to add.');

    return lines.join('\n');
  }

  return 'I could not understand. Type *menu* to see options.';
}

module.exports = {
  handleIncomingMessage
};