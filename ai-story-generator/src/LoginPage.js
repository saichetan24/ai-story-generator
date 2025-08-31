// import React, { useState } from 'react';

// function LoginPage() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');

//   const handleLogin = (e) => {
//     e.preventDefault();

//     // Basic validation
//     if (!email || !password) {
//       setError('Please enter both email and password');
//       return;
//     }

//     // Basic email format validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       setError('Please enter a valid email address');
//       return;
//     }

//     // Simple password validation (at least 6 characters)
//     if (password.length < 6) {
//       setError('Password must be at least 6 characters long');
//       return;
//     }

//     // If validation passes
//     try {
//       // Save user data to localStorage (simple authentication)
//       const userData = {
//         email: email,
//         // IMPORTANT: This is not secure. Never store passwords like this in real applications!
//         token: btoa(email + ':' + password),
//       };

//       localStorage.setItem('user', JSON.stringify(userData));

//       // Reset error
//       setError('');

//       // Show success message
//       alert('Login Successful!');

//       // Here you would typically:
//       // 1. Redirect to another page
//       // 2. Update app state
//       // 3. Close login modal
//     } catch (error) {
//       setError('Login failed. Please try again.');
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <div className="row justify-content-center">
//         <div className="col-md-6">
//           <div className="card shadow">
//             <div className="card-header bg-primary text-white text-center">
//               <h3>Login to AI Story Generator</h3>
//             </div>
//             <div className="card-body">
//               {error && (
//                 <div className="alert alert-danger alert-dismissible fade show" role="alert">
//                   {error}
//                   <button
//                     type="button"
//                     className="btn-close"
//                     onClick={() => setError('')}
//                   ></button>
//                 </div>
//               )}

//               <form onSubmit={handleLogin}>
//                 <div className="mb-3">
//                   <label htmlFor="email" className="form-label">Email address</label>
//                   <div className="input-group">
//                     <span className="input-group-text">✉️</span>
//                     <input
//                       type="email"
//                       className="form-control"
//                       id="email"
//                       placeholder="Enter your email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="mb-3">
//                   <label htmlFor="password" className="form-label">Password</label>
//                   <div className="input-group">
//                     <span className="input-group-text">🔐</span>
//                     <input
//                       type="password"
//                       className="form-control"
//                       id="password"
//                       placeholder="Enter your password"
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="mb-3 form-check">
//                   <input
//                     type="checkbox"
//                     className="form-check-input"
//                     id="rememberMe"
//                   />
//                   <label className="form-check-label" htmlFor="rememberMe">
//                     Remember me
//                   </label>
//                 </div>

//                 <button
//                   type="submit"
//                   className="btn btn-primary w-100"
//                 >
//                   Login
//                 </button>
//               </form>

//               <div className="text-center mt-3">
//                 <a href="#" className="text-decoration-none small">Forgot Password?</a>
//                 <p className="mt-2 small">
//                   Don't have an account?
//                   <a href="#" className="ms-1">Sign Up</a>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LoginPage;



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom"; // Import useNavigate

// function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate(); // Initialize navigation

//   const handleLogin = (e) => {
//     e.preventDefault();

//     // Basic validation
//     if (!email || !password) {
//       setError("Please enter both email and password");
//       return;
//     }

//     // Simple authentication (for testing, replace with API call)
//     if (email === "saichetan.guddeti@gmail.com" && password === "cheppanu") {
//       localStorage.setItem("user", JSON.stringify({ email }));
//       setError("");

//       alert("Login Successful!");
      
//       // Redirect to Story Generator Page after login
//       navigate("/generator");
//     } else {
//       setError("Invalid email or password");
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <div className="row justify-content-center">
//         <div className="col-md-6">
//           <div className="card shadow">
//             <div className="card-header bg-primary text-white text-center">
//               <h3>Login to AI Story Generator</h3>
//             </div>
//             <div className="card-body">
//               {error && (
//                 <div className="alert alert-danger alert-dismissible fade show" role="alert">
//                   {error}
//                   <button type="button" className="btn-close" onClick={() => setError("")}></button>
//                 </div>
//               )}

//               <form onSubmit={handleLogin}>
//                 <div className="mb-3">
//                   <label htmlFor="email" className="form-label">Email address</label>
//                   <input
//                     type="email"
//                     className="form-control"
//                     id="email"
//                     placeholder="Enter your email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <label htmlFor="password" className="form-label">Password</label>
//                   <input
//                     type="password"
//                     className="form-control"
//                     id="password"
//                     placeholder="Enter your password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                 </div>

//                 <button type="submit" className="btn btn-primary w-100">
//                   Login
//                 </button>
//               </form>

//               <div className="text-center mt-3">
//                 <p className="mt-2 small">
//                   Don't have an account? <a href="#" className="ms-1">Sign Up</a>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // export default LoginPage;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       setError("Please enter both email and password");
//       return;
//     }

//     try {
//       const response = await fetch("http://127.0.0.1:5000/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         localStorage.setItem("user", JSON.stringify({ email }));
//         setError("");
//         alert("Login Successful!");
//         navigate("/generator");
//       } else {
//         setError(data.error);
//       }
//     } catch (error) {
//       setError("Error logging in. Please try again.");
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <div className="row justify-content-center">
//         <div className="col-md-6">
//           <div className="card shadow">
//             <div className="card-header bg-primary text-white text-center">
//               <h3>Login</h3>
//             </div>
//             <div className="card-body">
//               {error && <div className="alert alert-danger">{error}</div>}

//               <form onSubmit={handleLogin}>
//                 <div className="mb-3">
//                   <label>Email</label>
//                   <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
//                 </div>

//                 <div className="mb-3">
//                   <label>Password</label>
//                   <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
//                 </div>

//                 <button type="submit" className="btn btn-primary w-100">Login</button>
//               </form>

//               <div className="text-center mt-3">
//                 <p>
//                   Don't have an account? <a href="/signup">Sign Up</a>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LoginPage;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./App.css";

// function LoginPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     if (!email || !password) {
//       setError("Please enter both email and password.");
//       return;
//     }

//     // For now, simulate a login
//     localStorage.setItem("user", JSON.stringify({ email }));
//     setError("");
//     navigate("/generator");
//   };

//   return (
//     <div className="auth-container">
//       <h2 className="auth-title">Login</h2>
//       {error && <p className="auth-error">{error}</p>}
//       <input
//         type="email"
//         className="auth-input"
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />
//       <input
//         type="password"
//         className="auth-input"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />
//       <button className="auth-button" onClick={handleLogin}>Login</button>
//       <p className="auth-text">
//         Don't have an account? <span className="auth-link" onClick={() => navigate("/signup")}>Sign Up</span>
//       </p>
//     </div>
//   );
// }

// export default LoginPage;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    localStorage.setItem("user", JSON.stringify({ email }));
    setError("");
    navigate("/generator");
  };

  return (
    <div className="auth-container">
      <h2 className="auth-title">Login</h2>
      {error && <p className="auth-error">{error}</p>}
      <input type="email" className="auth-input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" className="auth-input" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="auth-button" onClick={handleLogin}>Login</button>
    </div>
  );
}

export default LoginPage;
