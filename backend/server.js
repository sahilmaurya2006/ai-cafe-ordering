const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const { handleIncomingMessage } = require('./handlers/whatsappHandler');
const Order = require('./models/Order');

const app = express();

app.use(cors({
  origin: "*"
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const PORT = process.env.PORT || 4000;
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/whatsapp-cafe-demo';


// ---------------- MongoDB Connection ----------------
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected successfully');
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });


// ---------------- Health Check ----------------
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});


// ---------------- WhatsApp Webhook ----------------
app.post("/webhook/whatsapp", async (req, res) => {
  try {
    const from = req.body.From;
    const body = req.body.Body;

    let replyText = "Hello! AI Cafe bot is working.";

    try {
      // Try normal handler
      replyText = await handleIncomingMessage({
        from,
        body,
        table: 1,
      });
    } catch (err) {
      console.error("Handler failed (likely DB not running):", err);
      replyText = "Bot received your message, but database is offline.";
    }

    const twiml = `
<Response>
<Message>${replyText}</Message>
</Response>
`;

    res.set("Content-Type", "text/xml");
    res.send(twiml);

  } catch (err) {
    console.error("Webhook error:", err);
    res.status(500).send("Server error");
  }
});


// ---------------- Get Orders (Kitchen Dashboard) ----------------
app.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error('Fetch orders error:', err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});


// ---------------- Update Order Status ----------------
app.patch('/orders/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.json(order);
  } catch (err) {
    console.error('Update order error:', err);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});


// ---------------- Start Server ----------------
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});