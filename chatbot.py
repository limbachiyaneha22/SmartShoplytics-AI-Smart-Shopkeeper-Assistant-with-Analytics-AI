from flask import Flask, request, jsonify, render_template
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Serve the chatbot HTML
@app.route("/")
def home():
    return render_template("chatbot.html")

# Handle chat messages
@app.route("/get", methods=["POST"])
def get_response():
    data = request.get_json()
    user_message = data.get("message", "").lower()

    if "hello" in user_message or "hi" in user_message:
        reply = "Hi there! 👋 How can I help you today?"
    elif "sales" in user_message:
        reply = "Your total sales for this month are ₹45,000 💰"
    elif "stock" in user_message:
        reply = "You currently have 120 products in stock 📦"
    elif "top" in user_message or "product" in user_message:
        reply = "Top-selling products: Rice, Sugar, Soap, and Shampoo 🛒"
    elif "customer" in user_message:
        reply = "You have 58 regular customers and 12 new customers this month 👥"
    elif "revenue" in user_message:
        reply = "Your total revenue this month is ₹1,20,000 💵"
    elif "profit" in user_message:
        reply = "Your net profit margin is 25% 📈"
    elif "inventory" in user_message:
        reply = "Your inventory is 85% full. You may need to restock grains soon 🏪"
    elif "date" in user_message:
        from datetime import datetime
        reply = f"Today's date is {datetime.now().strftime('%d %B %Y')} 📅"
    elif "time" in user_message:
        from datetime import datetime
        reply = f"The current time is {datetime.now().strftime('%I:%M %p')} ⏰"
    elif "owner" in user_message or "developer" in user_message:
        reply = "This chatbot was developed by Neha Limbachiya 💻✨"
    elif "thank" in user_message:
        reply = "You're welcome! 😊 Always happy to help."
    elif "help" in user_message:
        reply = "You can ask me about sales, stock, customers, revenue, profit, inventory, or top products 🧾"
    else:
        reply = "Sorry, I didn’t get that. Please ask about sales, stock, or products 😊"



    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True)
