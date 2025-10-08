import React, { useState } from "react";
import axios from "axios";

const RazorpayPayment = ({ amount = 500 }) => {
  const [paymentStatus, setPaymentStatus] = useState("");

  const handlePayment = async () => {
    try {
      const rawToken = localStorage.getItem("jwt");
      if (!rawToken) {
        setPaymentStatus("User not logged in. Please login first.");
        return;
      }

      // Add Bearer if missing
      const token = rawToken.startsWith("Bearer ") ? rawToken : `Bearer ${rawToken}`;

      const response = await axios.post(
        `http://localhost:8080/api/payment/RAZORPAY/amount/${amount}`,
        {},
        {
          headers: { Authorization: token },
        }
      );

      const { payment_url } = response.data;
      window.location.href = payment_url;
    } catch (error) {
      console.error("Error generating payment link:", error);
      setPaymentStatus("Payment failed. Please try again.");
    }
  };

  return (
    <div className="payment-container">
      <h2>Proceed to Payment</h2>
      <p>Amount: ₹{amount}</p>
      <button onClick={handlePayment}>Pay with Razorpay</button>
      {paymentStatus && <p>{paymentStatus}</p>}
    </div>
  );
};

export default RazorpayPayment;
