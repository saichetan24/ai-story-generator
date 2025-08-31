// /* StoryGenerator.js */
// import React, { useState } from "react";
// import axios from "axios";
// import "./App.css";

// function StoryGenerator() {
//   const [words, setWords] = useState("");
//   const [selectedLength, setSelectedLength] = useState("small");
//   const [loading, setLoading] = useState(false);
//   const [story, setStory] = useState("");

//   const generateStory = async () => {
//     if (!words.trim()) {
//       alert("Please enter some words to generate a story.");
//       return;
//     }

//     setLoading(true);
//     setStory("");

//     try {
//       const response = await axios.post("http://localhost:5000/generate", {
//         words: words.split(","),
//         length: selectedLength,
//       });
//       setStory(response.data.story || "No story generated.");
//     } catch (error) {
//       setStory("Error generating story. Please try again.");
//       console.error("Error:", error);
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="story-container">
//       <h2>Generate Your AI-Powered Story</h2>
//       <textarea
//         className="story-input"
//         placeholder="Enter words separated by commas..."
//         value={words}
//         onChange={(e) => setWords(e.target.value)}
//       />

//       <select
//         className="length-selector"
//         value={selectedLength}
//         onChange={(e) => setSelectedLength(e.target.value)}
//       >
//         <option value="small">Small (20-50 lines)</option>
//         <option value="medium">Medium (50-70 lines)</option>
//         <option value="large">Large (100 lines)</option>
//       </select>

//       <button className="generate-btn" onClick={generateStory} disabled={loading}>
//         {loading ? "Generating..." : "Generate Story"}
//       </button>

//       {story && <div className="story-output"><p>{story}</p></div>}
//     </div>
//   );
// }

// export default StoryGenerator;

// import React, { useState } from "react";

// function StoryGenerator() {
//   const [words, setWords] = useState("");
//   const [story, setStory] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [length, setLength] = useState("small");

//   const handleGenerateStory = async () => {
//     if (!words.trim()) {
//       alert("Please enter words to generate a story.");
//       return;
//     }

//     setLoading(true);
//     setStory("");

//     try {
//       const response = await fetch("http://127.0.0.1:5000/generate", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ words: words.split(",").map(word => word.trim()), length }),
//       });

//       const data = await response.json();
//       setStory(data.story || "Failed to generate story.");
//     } catch (error) {
//       setStory("Error generating story. Please try again.");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="container text-center mt-5">
//       <h1 className="text-primary">AI Story Generator 📖✨</h1>
//       <input type="text" className="form-control mb-3" value={words} onChange={(e) => setWords(e.target.value)} placeholder="e.g. dragon, castle, hero" />
//       <select className="form-select mb-3" value={length} onChange={(e) => setLength(e.target.value)}>
//         <option value="small">Small (20-50 lines)</option>
//         <option value="medium">Medium (50-70 lines)</option>
//         <option value="large">Large (100+ lines)</option>
//       </select>
//       <button onClick={handleGenerateStory} disabled={loading} className="btn btn-primary">
//         {loading ? "Generating..." : "Generate Story"}
//       </button>
//       {story && <p className="mt-4">{story}</p>}
//     </div>
//   );
// }

// export default StoryGenerator;

/* SignupPage.js */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      setError("All fields are required.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    alert("Signup Successful! Redirecting to login...");
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <h2 className="auth-title">Create Your Account</h2>
      {error && <p className="auth-error">{error}</p>}
      <div className="auth-form">
        <input
          type="email"
          className="auth-input"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="auth-input"
          placeholder="Create password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="password"
          className="auth-input"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <button className="auth-button" onClick={handleSignup}>Sign Up</button>
      </div>
      <p className="auth-text">
        Already have an account? <span className="auth-link" onClick={() => navigate("/login")}>Login</span>
      </p>
    </div>
  );
}

export default SignupPage;
