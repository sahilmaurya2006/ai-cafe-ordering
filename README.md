☕ AI Café Ordering System
<p align="center"> <img src="https://readme-typing-svg.herokuapp.com?size=28&duration=3000&color=F59E0B&center=true&vCenter=true&width=700&lines=AI+Powered+Cafe+Ordering+System;Conversational+AI+Waiter;Order+Food+Using+Natural+Language"/> </p> <p align="center">








</p>
🚀 Overview

An AI-powered conversational ordering system that allows customers to order food using natural language via chat interfaces like WhatsApp or web chat.

The system acts as a virtual AI waiter capable of:

understanding customer requests

suggesting menu items

managing carts

placing orders automatically

This project demonstrates how LLM-powered conversational interfaces can automate restaurant ordering workflows.

🎬 Demo Workflow
Customer scans QR Code
        ↓
WhatsApp / Chat Opens
        ↓
Customer types order
        ↓
AI understands request
        ↓
Items added to cart
        ↓
Order stored in database
        ↓
Kitchen receives order
🧠 Key Features
AI Conversational Ordering

Customers can place orders naturally.

Example:

I want a cappuccino and a sandwich

The AI converts this into structured order data.

Capabilities:

Natural Language Understanding

Intent Detection

Item Extraction

Order Structuring

📋 Smart Menu Understanding

The system reads from a menu dataset and intelligently processes user requests.

Features:

Menu item recognition

Alternative suggestions

Item validation

Intelligent recommendations

🛒 Cart & Order Management

The system maintains a dynamic cart during conversation.

Supported operations:

Add items

Modify items

Remove items

Confirm order

Store orders in database

📡 Backend API

The backend handles the entire conversation pipeline:

Message processing

Order creation

Session tracking

Data persistence

🔄 Session Management

Each user interaction maintains a conversation session containing:

Current cart

Selected menu items

Conversation context

This enables multi-step conversational ordering.

🏗 System Architecture
Customer (WhatsApp / Chat UI)
            │
            ▼
    AI Conversation Engine
 (Natural Language Processing)
            │
            ▼
      Backend API (Node.js)
            │
            ▼
       MongoDB Database
      Orders + Sessions
🛠 Tech Stack
Backend

Node.js

Express.js

MongoDB

Mongoose

AI Layer

OpenAI API

Prompt Engineering

Conversational NLP

Deployment

Render (Backend)

Vercel (Frontend)

📂 Project Structure
ai-cafe-ordering
│
├── handlers
│   └── whatsappHandler.js
│
├── models
│   ├── Order.js
│   └── Session.js
│
├── services
│   ├── menu.js
│   └── suggestionEngine.js
│
├── server.js
├── package.json
└── README.md
⚙️ Installation

Clone the repository

git clone https://github.com/sahilmaurya2006/ai-cafe-ordering.git

Navigate to the project folder

cd ai-cafe-ordering

Install dependencies

npm install
🔑 Environment Variables

Create a .env file

PORT=5000
MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
▶️ Run the Project

Start the server

node server.js

or

npm start

Server runs at

http://localhost:5000
📡 API Example
POST /message

Request

{
  "user": "user123",
  "message": "I want a cappuccino and a croissant"
}

Response

{
  "cart": ["Cappuccino", "Croissant"]
}
💡 Use Cases

Smart cafés

AI restaurant ordering

WhatsApp commerce

Conversational kiosks

AI waiter systems

🔮 Future Improvements

Planned upgrades:

Online payments (Stripe / Razorpay)

Restaurant admin dashboard

Voice ordering

AI recommendation engine

Real-time kitchen display

👨‍💻 Author

Sahil Maurya

GitHub
https://github.com/sahilmaurya2006

⭐ Support

If you found this project useful:

⭐ Star the repository
🍴 Fork the project
🛠 Contribute improvements
