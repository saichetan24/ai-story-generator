# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import requests

# app = Flask(__name__)
# CORS(app)  # Enable CORS for frontend-backend communication

# # Set your Gemini API Key
# GEMINI_API_KEY = "AIzaSyA3UXr4f3uaFChOhHX1DO8d30N0VoMV4-o"  # Replace with your actual API key
# GEMINI_API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={GEMINI_API_KEY}"

# @app.route("/generate", methods=["POST"])
# def generate_story():
#     data = request.json
#     words = data.get("words", [])

#     if not words:
#         return jsonify({"error": "No words provided"}), 400

#     prompt = f"Write a creative short story using these words: {', '.join(words)}"

#     payload = {
#         "contents": [{
#             "parts": [{"text": prompt}]
#         }]
#     }

#     headers = {"Content-Type": "application/json"}

#     try:
#         response = requests.post(GEMINI_API_URL, json=payload, headers=headers)
#         response_data = response.json()

#         # Extract the generated story
#         if "candidates" in response_data and response_data["candidates"]:
#             story = response_data["candidates"][0]["content"]["parts"][0]["text"]
#             return jsonify({"story": story})

#         return jsonify({"error": "Gemini API returned an empty response", "details": response_data}), 500

#     except Exception as e:
#         return jsonify({"error": f"Gemini API error: {str(e)}"}), 500

# if __name__ == "__main__":
#     app.run(debug=True)


# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import requests

# app = Flask(__name__)
# CORS(app)  # Enable CORS for frontend-backend communication

# # Set your Gemini API Key
# GEMINI_API_KEY = "AIzaSyA3UXr4f3uaFChOhHX1DO8d30N0VoMV4-o"  # Replace with your actual API key
# GEMINI_API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={GEMINI_API_KEY}"

# @app.route("/generate", methods=["POST"])
# def generate_story():
#     data = request.json
#     words = data.get("words", [])

#     if not words:
#         return jsonify({"error": "No words provided"}), 400

#     prompt = f"Write a creative short story using these words: {', '.join(words)}"

#     payload = {
#         "contents": [{
#             "parts": [{"text": prompt}]
#         }]
#     }

#     headers = {"Content-Type": "application/json"}

#     try:
#         response = requests.post(GEMINI_API_URL, json=payload, headers=headers)
#         response_data = response.json()

#         # Extract the generated story
#         if "candidates" in response_data and response_data["candidates"]:
#             story = response_data["candidates"][0]["content"]["parts"][0]["text"]
#             return jsonify({"story": story})

#         return jsonify({"error": "Gemini API returned an empty response", "details": response_data}), 500

#     except Exception as e:
#         return jsonify({"error": f"Gemini API error: {str(e)}"}), 500

# if __name__ == "__main__":
#     app.run(debug=True)

from flask import Flask, request, jsonify, session
from flask_cors import CORS
from flask_pymongo import PyMongo
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend-backend communication

# Configure MongoDB
app.config["MONGO_URI"] = "mongodb://localhost:27017/ai_story_generator"
mongo = PyMongo(app)

# Set your Gemini API Key
GEMINI_API_KEY = ""  
GEMINI_API_URL = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={GEMINI_API_KEY}"

@app.route("/signup", methods=["POST"])
def signup():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Missing email or password"}), 400

    user_collection = mongo.db.users
    if user_collection.find_one({"email": email}):
        return jsonify({"error": "User already exists"}), 400

    user_collection.insert_one({
        "email": email,
        "password": password,
        "created_at": datetime.utcnow()
    })
    
    return jsonify({"message": "Signup successful"}), 201

@app.route("/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    user = mongo.db.users.find_one({"email": email, "password": password})

    if not user:
        return jsonify({"error": "Invalid credentials"}), 401

    session["user"] = email
    mongo.db.activity_logs.insert_one({
        "email": email,
        "action": "login",
        "timestamp": datetime.utcnow()
    })

    return jsonify({"message": "Login successful"}), 200

@app.route("/logout", methods=["POST"])
def logout():
    user_email = session.get("user")
    
    if not user_email:
        return jsonify({"error": "User not logged in"}), 401

    mongo.db.activity_logs.insert_one({
        "email": user_email,
        "action": "logout",
        "timestamp": datetime.utcnow()
    })

    session.pop("user", None)
    return jsonify({"message": "Logout successful"}), 200

@app.route("/generate", methods=["POST"])
def generate_story():
    data = request.json
    words = data.get("words", [])
    length = data.get("length", "small")  # "small", "medium", "large"

    if not words:
        return jsonify({"error": "No words provided"}), 400

    story_lengths = {"small": 50, "medium": 70, "large": 100}
    story_length = story_lengths.get(length, 50)

    prompt = f"Write a {story_length}-line story using these words: {', '.join(words)}"

    payload = {"contents": [{"parts": [{"text": prompt}]}]}
    headers = {"Content-Type": "application/json"}

    try:
        response = requests.post(GEMINI_API_URL, json=payload, headers=headers)
        response_data = response.json()

        if "candidates" in response_data and response_data["candidates"]:
            story = response_data["candidates"][0]["content"]["parts"][0]["text"]

            mongo.db.generated_stories.insert_one({
                "email": session.get("user"),
                "words": words,
                "length": length,
                "story": story,
                "timestamp": datetime.utcnow()
            })

            return jsonify({"story": story})

        return jsonify({"error": "Gemini API returned an empty response"}), 500

    except Exception as e:
        return jsonify({"error": f"Gemini API error: {str(e)}"}), 500

if __name__ == "__main__":
    app.secret_key = "supersecretkey"  # Change this to a strong secret key
    app.run(debug=True)
