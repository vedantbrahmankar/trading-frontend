// src/components/TwoFactorAuth.jsx
import React, { useState } from "react";
import { verifyOtp } from "../services/AuthService";

const TwoFactorAuth = ({ sessionId, onVerified, setStatus }) => {
  const [otp, setOtp] = useState("");

  const handleVerifyOtp = async () => {
    try {
      setStatus("Verifying OTP...");
      const data = await verifyOtp(otp, sessionId);

      if (data.twoFactorAuthEnabled && data.jwt) {
        setStatus("OTP verified successfully!");
        onVerified(data.jwt);
      } else {
        setStatus("OTP verification failed.");
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      setStatus(error.message || "Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="two-factor-container">
      <h3>Enter OTP</h3>
      <input
        type="text"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        placeholder="Enter OTP"
      />
      <button onClick={handleVerifyOtp}>Verify OTP</button>
    </div>
  );
};

export default TwoFactorAuth;
