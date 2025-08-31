# AI Story Generator

This project is an AI-powered story generator web application. It allows users to sign up, log in, and generate creative stories using selected words. The app uses a React frontend and a Flask backend, with MongoDB for user and story storage.

## Features
- User authentication (signup, login, logout)
- Story generation using Gemini API
- Stores user activity and generated stories in MongoDB
- Modern UI with React and Bootstrap

## Project Structure
```
ai-story-generator/
  backend/           # Flask backend (API, MongoDB, story logic)
  public/            # Static files for React frontend
  src/               # React frontend source code
  package.json       # Frontend dependencies and scripts
```

## Getting Started

### Prerequisites
- Node.js (v18 or v20 recommended)
- Python 3.8+
- MongoDB (local or cloud)

### Setup
1. **Clone the repository:**
   ```sh
   git clone https://github.com/saichetan24/ai-story-generator.git
   cd ai-story-generator
   ```
2. **Install frontend dependencies:**
   ```sh
   cd ai-story-generator
   npm install
   ```
3. **Set up Python virtual environment and install backend dependencies:**
   ```sh
   cd backend
   python -m venv .venv
   .venv\Scripts\activate  # On Windows
   pip install flask flask-cors flask-pymongo requests
   ```
4. **Start MongoDB:**
   - Make sure MongoDB is running locally or update the connection string in `backend/app.py`.
5. **Run the backend:**
   ```sh
   python app.py
   ```
6. **Run the frontend:**
   ```sh
   cd ..
   npm start
   ```

## Usage
- Open [http://localhost:3000](http://localhost:3000) in your browser.
- Sign up or log in, then generate stories!

## License
This project is for educational purposes.
