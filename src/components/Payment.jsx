import React, { useState } from "react";
import axios from "axios";

const Payment = ({ amount }) => {
  const [paymentStatus, setPaymentStatus] = useState("");

  const handlePayment = async () => {
    try {
      // Call the backend to create the payment order
      const response = await axios.post("http://localhost:8080/api/payment/razorpay", {
        amount: amount * 100, // Razorpay expects amount in paise
      });

      const { payment_url } = response.data; // Extract payment URL from the backend response

      // Redirect to the payment link
      window.location.href = payment_url;

    } catch (error) {
      console.error("Error generating payment link", error);
    }
  };

  return (
    <div>
      <h2>Proceed to Payment</h2>
      <p>Amount: ₹{amount}</p>
      <button onClick={handlePayment}>Pay Now</button>
      {paymentStatus && <p>{paymentStatus}</p>}
    </div>
  );
};

export default Payment;
