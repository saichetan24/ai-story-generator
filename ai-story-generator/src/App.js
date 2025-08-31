// import React, { useState } from "react";
// import axios from "axios";

// function App() {
//   const [words, setWords] = useState("");
//   const [story, setStory] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleGenerateStory = async () => {
//     if (!words.trim()) {
//       alert("Please enter words to generate a story.");
//       return;
//     }

//     setLoading(true);
//     setStory("");

//     try {
//       const response = await axios.post("http://127.0.0.1:5000/generate", {
//         words: words.split(",").map((word) => word.trim()),
//       });

//       if (response.data.story) {
//         setStory(response.data.story);
//       } else {
//         setStory("Failed to generate story.");
//       }
//     } catch (error) {
//       setStory("Error generating story. Please try again.");
//     }

//     setLoading(false);
//   };

//   return (
//     <div style={{ textAlign: "center", padding: "20px" }}>
//       <h1>AI Story Generator</h1>
//       <p>Enter words (comma-separated) to generate a story:</p>
//       <input
//         type="text"
//         value={words}
//         onChange={(e) => setWords(e.target.value)}
//         placeholder="e.g. dragon, castle, hero"
//         style={{ padding: "10px", width: "80%", maxWidth: "400px" }}
//       />
//       <br /><br />
//       <button onClick={handleGenerateStory} disabled={loading} style={{ padding: "10px 20px" }}>
//         {loading ? "Generating..." : "Generate Story"}
//       </button>
//       <br /><br />
//       {story && (
//         <div style={{ border: "1px solid #ddd", padding: "10px", marginTop: "20px", textAlign: "left" }}>
//           <h3>Generated Story:</h3>
//           <p>{story}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import axios from "axios";
// import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./App.css";

// function LandingPage() {
//   return (
//     <div className="overlay text-center">
//       <div>
//         <h1 className="display-4">Welcome to AI Story Generator 📖✨</h1>
//         <p className="lead">Create amazing AI-powered stories with just a few words!</p>
//         <Link to="/generator">
//           <button className="btn btn-light btn-lg">Get Started</button>
//         </Link>
//       </div>
//     </div>
//   );
// }

// function StoryGenerator() {
//   const [words, setWords] = useState("");
//   const [story, setStory] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleGenerateStory = async () => {
//     if (!words.trim()) {
//       alert("Please enter words to generate a story.");
//       return;
//     }

//     setLoading(true);
//     setStory("");

//     try {
//       const response = await axios.post("http://127.0.0.1:5000/generate", {
//         words: words.split(",").map((word) => word.trim()),
//       });

//       if (response.data.story) {
//         setStory(response.data.story);
//       } else {
//         setStory("Failed to generate story.");
//       }
//     } catch (error) {
//       setStory("Error generating story. Please try again.");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="container text-center mt-5">
//       <h1 className="mb-4 text-primary">AI Story Generator 📖✨</h1>
//       <p className="lead">Enter words and let AI create a story for you!</p>

//       <div className="card shadow-lg p-4 mx-auto" style={{ maxWidth: "500px" }}>
//         <input
//           type="text"
//           className="form-control mb-3"
//           value={words}
//           onChange={(e) => setWords(e.target.value)}
//           placeholder="e.g. dragon, castle, hero"
//         />
//         <button
//           onClick={handleGenerateStory}
//           disabled={loading}
//           className="btn btn-primary w-100"
//         >
//           {loading ? "Generating..." : "Generate Story"}
//         </button>
//       </div>

//       {story && (
//         <div className="card mt-4 shadow-lg p-4 mx-auto" style={{ maxWidth: "700px" }}>
//           <h3 className="text-secondary">Generated Story:</h3>
//           <p>{story}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LandingPage />} />
//         <Route path="/generator" element={<StoryGenerator />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// import React from "react";
// import { BrowserRouter as Router, Route, Routes, Link, useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./App.css";
// import LoginPage from "./LoginPage"; // Import Login Page

// function LandingPage() {
//   return (
//     <div className="overlay text-center">
//       <div>
//         <h1 className="display-4">Welcome to AI Story Generator 📖✨</h1>
//         <p className="lead">Create amazing AI-powered stories with just a few words!</p>
//         <Link to="/login">
//           <button className="btn btn-light btn-lg m-2">Login</button>
//         </Link>
//         <Link to="/generator">
//           <button className="btn btn-primary btn-lg">Get Started</button>
//         </Link>
//       </div>
//     </div>
//   );
// }

// function StoryGenerator() {
//   const [words, setWords] = React.useState("");
//   const [story, setStory] = React.useState("");
//   const [loading, setLoading] = React.useState(false);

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
//         body: JSON.stringify({ words: words.split(",").map((word) => word.trim()) }),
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
//       <h1 className="mb-4 text-primary">AI Story Generator 📖✨</h1>
//       <p className="lead">Enter words and let AI create a story for you!</p>

//       <div className="card shadow-lg p-4 mx-auto" style={{ maxWidth: "500px" }}>
//         <input
//           type="text"
//           className="form-control mb-3"
//           value={words}
//           onChange={(e) => setWords(e.target.value)}
//           placeholder="e.g. dragon, castle, hero"
//         />
//         <button
//           onClick={handleGenerateStory}
//           disabled={loading}
//           className="btn btn-primary w-100"
//         >
//           {loading ? "Generating..." : "Generate Story"}
//         </button>
//       </div>

//       {story && (
//         <div className="card mt-4 shadow-lg p-4 mx-auto" style={{ maxWidth: "700px" }}>
//           <h3 className="text-secondary">Generated Story:</h3>
//           <p>{story}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// function ProtectedRoute({ children }) {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!user) {
//     navigate("/login"); // Redirect to login if user is not authenticated
//   }

//   return children;
// }

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LandingPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route
//           path="/generator"
//           element={
//             <ProtectedRoute>
//               <StoryGenerator />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// import React from "react";
// import { BrowserRouter as Router, Route, Routes, Link, useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./App.css";
// import LoginPage from "./LoginPage";

// function LandingPage() {
//   return (
//     <div className="overlay text-center">
//       <h1 className="display-3">Welcome to AI Story Generator 📖✨</h1>
//       <p className="lead">Turn words into amazing AI-powered stories in seconds!</p>
//       <div className="mt-4">
//         <Link to="/login">
//           <button className="btn btn-light btn-lg btn-custom mx-2">Login</button>
//         </Link>
//         <Link to="/generator">
//           <button className="btn btn-primary btn-lg btn-custom">Get Started</button>
//         </Link>
//       </div>
//     </div>
//   );
// }

// function StoryGenerator() {
//   const [words, setWords] = React.useState("");
//   const [story, setStory] = React.useState("");
//   const [loading, setLoading] = React.useState(false);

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
//         body: JSON.stringify({ words: words.split(",").map((word) => word.trim()) }),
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
//       <h1 className="mb-4 text-primary">AI Story Generator 📖✨</h1>
//       <p className="lead">Enter words and let AI create a story for you!</p>

//       <div className="card shadow-lg p-4 mx-auto" style={{ maxWidth: "500px" }}>
//         <div className="input-group mb-3">
//           <input
//             type="text"
//             className="form-control"
//             value={words}
//             onChange={(e) => setWords(e.target.value)}
//             placeholder="e.g. dragon, castle, hero"
//           />
//           <button onClick={handleGenerateStory} disabled={loading} className="btn btn-primary">
//             {loading ? "Generating..." : "Generate"}
//           </button>
//         </div>
//       </div>

//       {story && (
//         <div className="card mt-4 shadow-lg p-4 mx-auto" style={{ maxWidth: "700px" }}>
//           <h3 className="text-secondary">Generated Story:</h3>
//           <p>{story}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// function ProtectedRoute({ children }) {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!user) {
//     navigate("/login");
//   }

//   return children;
// }

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LandingPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route
//           path="/generator"
//           element={
//             <ProtectedRoute>
//               <StoryGenerator />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import { BrowserRouter as Router, Route, Routes, Link, useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./App.css";
// import LoginPage from "./LoginPage";

// function LandingPage() {
//   return (
//     <div className="overlay text-center">
//       <div>
//         <h1 className="display-4">Welcome to AI Story Generator 📖✨</h1>
//         <p className="lead">Create amazing AI-powered stories with just a few words!</p>
//         <Link to="/login">
//           <button className="btn btn-light btn-lg m-2">Login</button>
//         </Link>
//         <Link to="/generator">
//           <button className="btn btn-primary btn-lg">Get Started</button>
//         </Link>
//       </div>
//     </div>
//   );
// }

// function StoryGenerator() {
//   const [words, setWords] = useState("");
//   const [story, setStory] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [length, setLength] = useState("small"); // Default to small story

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
//         body: JSON.stringify({
//           words: words.split(",").map((word) => word.trim()),
//           length, // Pass the selected length option
//         }),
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
//       <h1 className="mb-4 text-primary">AI Story Generator 📖✨</h1>
//       <p className="lead">Enter words and let AI create a story for you!</p>

//       <div className="card shadow-lg p-4 mx-auto" style={{ maxWidth: "500px" }}>
//         <input
//           type="text"
//           className="form-control mb-3"
//           value={words}
//           onChange={(e) => setWords(e.target.value)}
//           placeholder="e.g. dragon, castle, hero"
//         />

//         {/* Story Length Selection */}
//         <div className="mb-3">
//           <label className="form-label">Select Story Length:</label>
//           <select
//             className="form-select"
//             value={length}
//             onChange={(e) => setLength(e.target.value)}
//           >
//             <option value="small">Small (20-50 lines)</option>
//             <option value="medium">Medium (50-70 lines)</option>
//             <option value="large">Large (100+ lines)</option>
//           </select>
//         </div>

//         <button
//           onClick={handleGenerateStory}
//           disabled={loading}
//           className="btn btn-primary w-100"
//         >
//           {loading ? "Generating..." : "Generate Story"}
//         </button>
//       </div>

//       {story && (
//         <div className="card mt-4 shadow-lg p-4 mx-auto" style={{ maxWidth: "700px" }}>
//           <h3 className="text-secondary">Generated Story:</h3>
//           <p>{story}</p>
//           <button
//             className="btn btn-success mt-3"
//             onClick={() => navigator.clipboard.writeText(story)}
//           >
//             Copy Story
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// function ProtectedRoute({ children }) {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!user) {
//     navigate("/login"); // Redirect to login if user is not authenticated
//     return null;
//   }

//   return children;
// }

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LandingPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route
//           path="/generator"
//           element={
//             <ProtectedRoute>
//               <StoryGenerator />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// /* App.js */
// import React from "react";
// import { BrowserRouter as Router, Route, Routes, Link, useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./App.css";
// import LoginPage from "./LoginPage";
// import SignupPage from "./SignupPage";

// function LandingPage() {
//   return (
//     <div className="overlay">
//       <div>
//         <h1 className="display-4">Welcome to AI Story Generator 📖✨</h1>
//         <p className="lead">Create amazing AI-powered stories with just a few words!</p>
//         <Link to="/login">
//           <button className="btn btn-light btn-lg m-2">Login</button>
//         </Link>
//       </div>
//     </div>
//   );
// }

// function StoryGenerator() {
//   const [words, setWords] = React.useState("");
//   const [story, setStory] = React.useState("");
//   const [loading, setLoading] = React.useState(false);
//   const [storyLength, setStoryLength] = React.useState("small");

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
//         body: JSON.stringify({ words: words.split(","), length: storyLength }),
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
//       <h1 className="mb-4 text-primary">AI Story Generator 📖✨</h1>
//       <p className="lead">Enter words and let AI create a story for you!</p>

//       <div className="card shadow-lg p-4 mx-auto" style={{ maxWidth: "500px" }}>
//         <input
//           type="text"
//           className="form-control mb-3"
//           value={words}
//           onChange={(e) => setWords(e.target.value)}
//           placeholder="e.g. dragon, castle, hero"
//         />

//         {/* Dropdown for Story Length */}
//         <select className="form-control mb-3" value={storyLength} onChange={(e) => setStoryLength(e.target.value)}>
//           <option value="small">Small Story (20-50 lines)</option>
//           <option value="medium">Medium Story (50-70 lines)</option>
//           <option value="large">Large Story (100+ lines)</option>
//         </select>

//         <button onClick={handleGenerateStory} disabled={loading} className="btn btn-primary w-100">
//           {loading ? "Generating..." : "Generate Story"}
//         </button>
//       </div>

//       {story && (
//         <div className="card mt-4 shadow-lg p-4 mx-auto" style={{ maxWidth: "700px" }}>
//           <h3 className="text-secondary">Generated Story:</h3>
//           <p>{story}</p>
//           <button className="btn btn-success mt-3" onClick={() => navigator.clipboard.writeText(story)}>
//             Copy Story
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// // Protected Route for Story Generator (Requires Login)
// function ProtectedRoute({ children }) {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));
//   if (!user) {
//     navigate("/login");
//     return null;
//   }
//   return children;
// }

// // Main App Component
// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LandingPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/signup" element={<SignupPage />} />
//         <Route path="/generator" element={<ProtectedRoute><StoryGenerator /></ProtectedRoute>} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import { BrowserRouter as Router, Route, Routes, Link, useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./App.css";
// import LoginPage from "./LoginPage";

// function LandingPage() {
//   return (
//     <div className="overlay text-center">
//       <div>
//         <h1 className="display-4">Welcome to AI Story Generator 📖✨</h1>
//         <p className="lead">Create amazing AI-powered stories with just a few words!</p>
//         <Link to="/login">
//           <button className="btn btn-light btn-lg m-2">Login</button>
//         </Link>
//         <Link to="/generator">
//           <button className="btn btn-primary btn-lg">Get Started</button>
//         </Link>
//       </div>
//     </div>
//   );
// }

// function StoryGenerator() {
//   const [words, setWords] = useState("");
//   const [story, setStory] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [length, setLength] = useState("small"); // Default to small story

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
//         body: JSON.stringify({
//           words: words.split(",").map((word) => word.trim()),
//           length, // Pass the selected length option
//         }),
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
//       <h1 className="mb-4 text-primary">AI Story Generator 📖✨</h1>
//       <p className="lead">Enter words and let AI create a story for you!</p>

//       <div className="card shadow-lg p-4 mx-auto" style={{ maxWidth: "500px" }}>
//         <input
//           type="text"
//           className="form-control mb-3"
//           value={words}
//           onChange={(e) => setWords(e.target.value)}
//           placeholder="e.g. dragon, castle, hero"
//         />

//         {/* Story Length Selection */}
//         <div className="mb-3">
//           <label className="form-label">Select Story Length:</label>
//           <select
//             className="form-select"
//             value={length}
//             onChange={(e) => setLength(e.target.value)}
//           >
//             <option value="small">Small (20-50 lines)</option>
//             <option value="medium">Medium (50-70 lines)</option>
//             <option value="large">Large (100+ lines)</option>
//           </select>
//         </div>

//         <button
//           onClick={handleGenerateStory}
//           disabled={loading}
//           className="btn btn-primary w-100"
//         >
//           {loading ? "Generating..." : "Generate Story"}
//         </button>
//       </div>

//       {story && (
//         <div className="card mt-4 shadow-lg p-4 mx-auto" style={{ maxWidth: "700px" }}>
//           <h3 className="text-secondary">Generated Story:</h3>
//           <p>{story}</p>
//           <button
//             className="btn btn-success mt-3"
//             onClick={() => navigator.clipboard.writeText(story)}
//           >
//             Copy Story
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// function ProtectedRoute({ children }) {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!user) {
//     navigate("/login"); // Redirect to login if user is not authenticated
//     return null;
//   }

//   return children;
// }

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LandingPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route
//           path="/generator"
//           element={
//             <ProtectedRoute>
//               <StoryGenerator />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// import React from "react";
// import { BrowserRouter as Router, Route, Routes, Link, useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./App.css";
// import LoginPage from "./LoginPage";
// import SignupPage from "./SignupPage";
// import StoryGenerator from "./StoryGenerator";

// function LandingPage() {
//   return (
//     <div className="overlay text-center">
//       <div>
//         <h1 className="display-4">Welcome to AI Story Generator 📖✨</h1>
//         <p className="lead">Create amazing AI-powered stories with just a few words!</p>
//         <Link to="/login">
//           <button className="auth-button m-2">Login</button>
//         </Link>
//         <Link to="/generator">
//           <button className="auth-button">Get Started</button>
//         </Link>
//       </div>
//     </div>
//   );
// }

// function ProtectedRoute({ children }) {
//   const navigate = useNavigate();
//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!user) {
//     navigate("/login");
//     return null;
//   }

//   return children;
// }

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LandingPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/signup" element={<SignupPage />} />
//         <Route path="/generator" element={
//           <ProtectedRoute>
//             <StoryGenerator />
//           </ProtectedRoute>
//         } />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import LoginPage from "./LoginPage";
import SignupPage from "./SignupPage";
import StoryGenerator from "./StoryGenerator";

function HomePage() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    const isAuthenticated = localStorage.getItem("user");
    if (isAuthenticated) {
      navigate("/generator");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="overlay text-center">
      <h1 className="display-4">Welcome to AI Story Generator 📖✨</h1>
      <p className="lead">Create amazing AI-powered stories with just a few words!</p>
      <button className="btn btn-light btn-lg m-2" onClick={() => navigate("/login")}>Login</button>
      <button className="btn btn-primary btn-lg" onClick={handleGetStarted}>Get Started</button>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem("user");
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/generator" element={
          <ProtectedRoute>
            <StoryGenerator />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
