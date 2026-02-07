from flask import Flask, jsonify, request
from flask_cors import CORS
from pymongo import MongoClient

print("SERVER STARTING...")

app = Flask(__name__)
CORS(app)

client = MongoClient("mongodb://localhost:27017/")
db = client["expense_tracker"]
collection = db["expenses"]


@app.route("/")
def home():
    return "API WORKING"


@app.route("/expenses", methods=["GET"])
def get_expenses():
    data = list(collection.find({}, {"_id": 0}))
    return jsonify(data)


@app.route("/add_expense", methods=["POST"])
def add_expense():
    data = request.json
    collection.insert_one(data)
    return jsonify({"message": "Added"}), 201


if __name__ == "__main__":
    # ⚠️ disable reloader (important on Windows)
    app.run(port=5000, debug=True, use_reloader=False)
