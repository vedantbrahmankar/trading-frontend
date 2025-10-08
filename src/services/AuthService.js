import axios from 'axios';

// Your backend base URL for auth routes
const API_URL = 'http://localhost:8080/auth'; // Adjust if your backend URL or port is different

// Login (signin) API call
export const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/signin`, {
      email,
      password,
    });
    return response.data; // response contains jwt or OTP session info
  } catch (error) {
    // You can customize error handling here
    throw error.response?.data || error.message;
  }
};

// OTP verification API call
export const verifyOtp = async (otp, sessionId) => {
  try {
    const response = await axios.post(`${API_URL}/two-factor/otp/${otp}`, null, {
      params: { id: sessionId },
    });
    return response.data; // response contains jwt after OTP verified
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// Signup API call (optional, if you want register)
export const register = async (fullName, email, password) => {
  try {
    const response = await axios.post(`${API_URL}/signup`, {
      fullName,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
