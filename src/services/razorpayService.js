// src/services/razorpayService.js
import Razorpay from "razorpay";

const createOrder = async (amount) => {
  // API call to backend for Razorpay order creation (mocked for now)
  const order = {
    id: "order_id_123",
    amount: amount,
    currency: "INR",
  };
  return order;
};

export { createOrder };
