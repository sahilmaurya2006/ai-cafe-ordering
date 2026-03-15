const MENU_ITEMS = [
  {
    id: 1,
    name: 'Cold Coffee',
    price: 120,
    tags: ['cold', 'coffee', 'drink'],
  },
  {
    id: 2,
    name: 'Chocolate Ice Cream',
    price: 150,
    tags: ['cold', 'chocolate', 'dessert'],
  },
  {
    id: 3,
    name: 'Choco Chip Sundae',
    price: 180,
    tags: ['cold', 'chocolate', 'toppings', 'dessert'],
  },
  {
    id: 4,
    name: 'Cold Chocolate Shake',
    price: 160,
    tags: ['cold', 'chocolate', 'drink'],
  },
  {
    id: 5,
    name: 'Veg Sandwich',
    price: 100,
    tags: ['snack', 'veg'],
  },
];

function buildMenuText() {
  const lines = ['Menu'];
  MENU_ITEMS.forEach((item) => {
    lines.push(`${item.id}. ${item.name} — ₹${item.price}`);
  });
  return lines.join('\n');
}

function findItemBySelection(selection) {
  if (!selection) return null;
  const normalized = selection.trim().toLowerCase();

  const asNumber = parseInt(normalized, 10);
  if (!isNaN(asNumber)) {
    const byId = MENU_ITEMS.find((item) => item.id === asNumber);
    if (byId) return byId;
  }

  return MENU_ITEMS.find(
    (item) => item.name.toLowerCase() === normalized
  );
}

module.exports = {
  MENU_ITEMS,
  buildMenuText,
  findItemBySelection,
};

