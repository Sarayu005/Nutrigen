from flask import Flask, request, jsonify
from flask_cors import CORS
from mood_meal_generator import suggest_meal_for_mood

app = Flask(__name__)
CORS(app)  # Allow frontend React to access backend

# ✅ Add this simple test route
@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "status": "NutriGen Flask Backend is running ✅",
        "message": "Use POST /mood-meal to get mood-based meal suggestions."
    })

# 🎯 Mood-based meal API
@app.route("/mood-meal", methods=["POST"])
def mood_meal():
    data = request.get_json()
    mood_text = data.get("mood_text", "")
    result = suggest_meal_for_mood(mood_text)
    return jsonify(result)

if __name__ == "__main__":
    app.run(port=5001, debug=True)
