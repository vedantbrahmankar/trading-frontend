// import React, { useState } from "react";
// import axios from "axios";

// const Login = ({ onLoginSuccess }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [status, setStatus] = useState("");
//   const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
//   const [otp, setOtp] = useState("");
//   const [sessionId, setSessionId] = useState(null);

//   // Handle initial login (email + password)
//   const handleLogin = async () => {
//     try {
//       setStatus("Logging in...");
//       const response = await axios.post("http://localhost:8080/auth/signin", {
//         email,
//         password,
//       });

//       const data = response.data;

//       if (data.twoFactorAuthEnabled) {
//         setTwoFactorEnabled(true);
//         setSessionId(data.session); // Save session id for OTP verification
//         setStatus("Two-factor authentication required. Please enter OTP sent to your email.");
//       } else if (data.status) {
//         localStorage.setItem("jwt", data.jwt);
//         setStatus("Login successful!");
//         onLoginSuccess?.();
//       }
//     } catch (error) {
//       console.error("Login failed:", error);
//       if (error.response && error.response.data && error.response.data.message) {
//         setStatus(error.response.data.message);
//       } else {
//         setStatus("Login failed. Please try again.");
//       }
//     }
//   };

//   // Handle OTP verification for two-factor auth
//   const handleVerifyOtp = async () => {
//     try {
//       setStatus("Verifying OTP...");
//       const response = await axios.post(
//         `http://localhost:8080/auth/two-factor/otp/${otp}?id=${sessionId}`
//       );
//       const data = response.data;
//       if (data.twoFactorAuthEnabled && data.jwt) {
//         localStorage.setItem("jwt", data.jwt);
//         setStatus("Two-factor authentication verified. Login successful!");
//         setTwoFactorEnabled(false);
//         onLoginSuccess?.();
//       } else {
//         setStatus("OTP verification failed.");
//       }
//     } catch (error) {
//       console.error("OTP verification error:", error);
//       setStatus("Invalid OTP. Please try again.");
//     }
//   };

//   return (
//     <div className="login-container">
//       <h2>Login</h2>
//       {!twoFactorEnabled ? (
//         <>
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           /><br />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           /><br />
//           <button onClick={handleLogin}>Login</button>
//         </>
//       ) : (
//         <>
//           <input
//             type="text"
//             placeholder="Enter OTP"
//             value={otp}
//             onChange={(e) => setOtp(e.target.value)}
//           /><br />
//           <button onClick={handleVerifyOtp}>Verify OTP</button>
//         </>
//       )}
//       <p>{status}</p>
//     </div>
//   );
// };

// export default Login;
// src/components/Login.jsx
import React, { useState } from "react";
import { login, verifyOtp } from "../services/AuthService";
import TwoFactorAuth from "./TwoFactorAuth";  // Import the separate component

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [sessionId, setSessionId] = useState(null);

  // Handle initial login (email + password)
  const handleLogin = async () => {
    try {
      setStatus("Logging in...");
      const data = await login(email, password);

      if (data.twoFactorAuthEnabled) {
        setTwoFactorEnabled(true);
        setSessionId(data.session);
        setStatus("Two-factor authentication required. Please enter OTP sent to your email.");
      } else if (data.status) {
        localStorage.setItem("jwt", data.jwt);
        setStatus("Login successful!");
        onLoginSuccess?.();
      }
    } catch (error) {
      console.error("Login failed:", error);
      setStatus(error.message || "Login failed. Please try again.");
    }
  };

  // Callback from TwoFactorAuth component after successful OTP verification
  const onOtpVerified = (jwt) => {
    localStorage.setItem("jwt", jwt);
    setStatus("Two-factor authentication verified. Login successful!");
    setTwoFactorEnabled(false);
    onLoginSuccess?.();
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      {!twoFactorEnabled ? (
        <>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          /><br />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          /><br />
          <button onClick={handleLogin}>Login</button>
        </>
      ) : (
        <TwoFactorAuth
          sessionId={sessionId}
          onVerified={onOtpVerified}
          setStatus={setStatus}
        />
      )}
      <p>{status}</p>
    </div>
  );
};

export default Login;
