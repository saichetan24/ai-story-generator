// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./App.css";

// function SignupPage() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleSignup = (e) => {
//     e.preventDefault();

//     if (!email || !password || !confirmPassword) {
//       setError("All fields are required.");
//       return;
//     }
//     if (password !== confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }

//     setError("");
//     alert("Signup Successful! Redirecting to login...");
//     navigate("/login");
//   };

//   return (
//     <div className="auth-container">
//       <h2 className="auth-title">Sign Up</h2>
//       {error && <p className="auth-error">{error}</p>}

//       <table className="auth-table">
//         <tbody>
//           <tr>
//             <td className="auth-label"><label>Email:</label></td>
//             <td>
//               <input
//                 type="email"
//                 className="auth-input"
//                 placeholder="Enter your email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//             </td>
//           </tr>
//           <tr>
//             <td className="auth-label"><label>Password:</label></td>
//             <td>
//               <input
//                 type="password"
//                 className="auth-input"
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//             </td>
//           </tr>
//           <tr>
//             <td className="auth-label"><label>Confirm Password:</label></td>
//             <td>
//               <input
//                 type="password"
//                 className="auth-input"
//                 placeholder="Confirm your password"
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//               />
//             </td>
//           </tr>
//           <tr>
//             <td colSpan="2" className="auth-button-container">
//               <button className="auth-button" onClick={handleSignup}>Sign Up</button>
//             </td>
//           </tr>
//         </tbody>
//       </table>

//       <p className="auth-text">
//         Already have an account? <span className="auth-link" onClick={() => navigate("/login")}>Login</span>
//       </p>
//     </div>
//   );
// }

// export default SignupPage;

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
        <input type="email" className="auth-input" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="auth-input" placeholder="Create password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <input type="password" className="auth-input" placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        <button className="auth-button" onClick={handleSignup}>Sign Up</button>
      </div>
    </div>
  );
}

export default SignupPage;
