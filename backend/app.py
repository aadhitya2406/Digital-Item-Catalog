# backend/app.py
import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from typing import Optional, List, Dict, Any

load_dotenv()

FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")

app = Flask(__name__)
CORS(app, origins=[FRONTEND_ORIGIN], supports_credentials=True)

# === Product data (laptop + electronics + accessories) ===
# Image URLs are publicly-hosted Unsplash images (sized via w=800 query)
_ITEMS: List[Dict[str, Any]] = [
    {
        "id": 1,
        "name": "15\" Ultrabook Laptop",
        "description": "Slim 15-inch ultrabook with Intel i7, 16GB RAM, 512GB SSD, and long battery life — perfect for work and travel.",
        "category": "Electronics",
        "price": 1199.00,
        "image_url": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800"
    },
    {
        "id": 2,
        "name": "Wireless Noise-Cancelling Headphones",
        "description": "Over-ear headphones with active noise cancellation, 30h battery life and comfortable ear pads.",
        "category": "Electronics",
        "price": 249.99,
        "image_url": "https://images.unsplash.com/photo-1518444024134-8d1b66a2aee3?w=800"
    },
    {
        "id": 3,
        "name": "Dash Cam 4K",
        "description": "4K dash cam with night vision, loop recording and wide-angle lens for crisp road footage.",
        "category": "Electronics",
        "price": 129.99,
        "image_url": "https://images.unsplash.com/photo-1526178614430-6d8f6a5b7f3f?w=800"
    },
    {
        "id": 4,
        "name": "Aluminum Laptop Stand",
        "description": "Ergonomic adjustable aluminum laptop stand to raise screen height and improve posture.",
        "category": "Accessories",
        "price": 49.99,
        "image_url": "https://images.unsplash.com/photo-1522199710521-72d69614c702?w=800"
    },
    {
        "id": 5,
        "name": "USB-C Multiport Hub",
        "description": "Compact USB-C hub with HDMI, 2x USB-A, SD card reader and ethernet for modern laptops.",
        "category": "Accessories",
        "price": 39.99,
        "image_url": "https://images.unsplash.com/photo-1587825140708-8d6b94f1b3d6?w=800"
    },
    {
        "id": 6,
        "name": "Mechanical Keyboard (Tactile)",
        "description": "Compact 75% mechanical keyboard with tactile switches and RGB backlight.",
        "category": "Accessories",
        "price": 119.99,
        "image_url": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800"
    },
    {
        "id": 7,
        "name": "Portable Charger 20,000mAh",
        "description": "High-capacity portable power bank with dual USB-C fast charge outputs.",
        "category": "Electronics",
        "price": 59.99,
        "image_url": "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800"
    }
]

# Utility: filter by search and/or category
def filter_items(search: Optional[str], category: Optional[str]):
    result = list(_ITEMS)
    if search and search.strip():
        q = search.lower().strip()
        result = [
            it for it in result
            if q in (it.get("name") or "").lower() or q in (it.get("description") or "").lower()
        ]
    if category and category.strip():
        cat = category.lower().strip()
        result = [it for it in result if (it.get("category") or "").lower() == cat]
    return result

@app.route("/", methods=["GET"])
def root():
    return jsonify({"status": "ok", "message": "Backend running", "items_count": len(_ITEMS)}), 200

@app.route("/items", methods=["GET"])
def get_items():
    """
    Query params:
      - search (optional): substring search on name + description
      - category (optional): category exact match (case-insensitive)
    """
    search = request.args.get("search")
    category = request.args.get("category")
    data = filter_items(search, category)
    return jsonify(data), 200

@app.route("/items/<int:item_id>", methods=["GET"])
def get_item(item_id: int):
    item = next((it for it in _ITEMS if it["id"] == item_id), None)
    if not item:
        return jsonify({"detail": "Item not found"}), 404
    return jsonify(item), 200

@app.route("/items/<int:item_id>/submit", methods=["POST"])
def submit_item(item_id: int):
    payload = request.get_json(silent=True) or {}
    # In a real app you'd validate and persist the submission.
    # For now return a success message and echo the payload.
    item = next((it for it in _ITEMS if it["id"] == item_id), None)
    if not item:
        return jsonify({"detail": "Item not found"}), 404
    return jsonify({
        "success": True,
        "message": f"Request for '{item['name']}' received",
        "data": payload
    }), 200

# Run if executed directly
if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    # Note: keep debug=False in production; debug=True is OK for local dev
    app.run(host="127.0.0.1", port=port, debug=True)
