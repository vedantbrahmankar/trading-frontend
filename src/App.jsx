// import React, { useState } from "react";
// import CryptoTable from "./components/CryptoTable";
// import Wallet from "./components/Wallet";
// import RazorpayPayment from "./components/RazorpayPayment";
// import TwoFactorAuth from "./components/TwoFactorAuth";
// import ChatBot from "./components/ChatBot";
// import Login from "./components/Login";  // Import Login
// import "./styles/main.css";

// const App = () => {
//   const [activeTab, setActiveTab] = useState("home");
//   const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("jwt"));
//   const paymentAmount = 500;  // ₹500 example

//   // When login succeeds, update state
//   const handleLoginSuccess = () => {
//     setIsLoggedIn(true);
//     setActiveTab("home"); // Redirect to home or wherever you want
//   };

//   // Optional logout
//   const handleLogout = () => {
//     localStorage.removeItem("jwt");
//     setIsLoggedIn(false);
//     setActiveTab("home");
//   };

//   return (
//     <div className="app-container">
//       <div className="tabs">
//         <button onClick={() => setActiveTab("home")} className={activeTab === "home" ? "active" : ""}>
//           Home
//         </button>
//         <button onClick={() => setActiveTab("wallet")} className={activeTab === "wallet" ? "active" : ""}>
//           Wallet
//         </button>
//         <button onClick={() => setActiveTab("payment")} className={activeTab === "payment" ? "active" : ""}>
//           Payment
//         </button>
//         <button onClick={() => setActiveTab("twofa")} className={activeTab === "twofa" ? "active" : ""}>
//           Two-Factor Authentication
//         </button>

//         {isLoggedIn ? (
//           <button onClick={handleLogout} style={{ marginLeft: "auto", color: "red" }}>
//             Logout
//           </button>
//         ) : (
//           <button onClick={() => setActiveTab("login")} style={{ marginLeft: "auto" }}>
//             Login
//           </button>
//         )}
//       </div>

//       <div className="tab-content">
//         {!isLoggedIn && activeTab !== "login" && (
//           <p>Please login to access other features.</p>
//         )}

//         {activeTab === "home" && <CryptoTable />}
//         {activeTab === "wallet" && isLoggedIn && <Wallet />}
//         {activeTab === "payment" && isLoggedIn && <RazorpayPayment amount={paymentAmount} />}
//         {activeTab === "twofa" && isLoggedIn && <TwoFactorAuth />}
//         {activeTab === "login" && !isLoggedIn && <Login onLoginSuccess={handleLoginSuccess} />}
//       </div>

//       <ChatBot />
//     </div>
//   );
// };

// export default App;
import React, { useState } from "react";
import CryptoTable from "./components/CryptoTable";
import Wallet from "./components/Wallet";
import RazorpayPayment from "./components/RazorpayPayment";
import TwoFactorAuth from "./components/TwoFactorAuth";
import ChatBot from "./components/ChatBot";
import Login from "./components/Login";
import "./styles/main.css";

const App = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("jwt"));
  const paymentAmount = 500; // ₹500 example

  // On successful login
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setActiveTab("home");
  };

  // On logout
  const handleLogout = () => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    setActiveTab("home");
  };

  return (
    <div className="app-container">
      <div className="tabs">
        <button
          onClick={() => setActiveTab("home")}
          className={activeTab === "home" ? "active" : ""}
        >
          Home
        </button>

        <button
          onClick={() => setActiveTab("wallet")}
          className={activeTab === "wallet" ? "active" : ""}
        >
          Wallet
        </button>

        <button
          onClick={() => setActiveTab("payment")}
          className={activeTab === "payment" ? "active" : ""}
        >
          Payment
        </button>

        <button
          onClick={() => setActiveTab("twofa")}
          className={activeTab === "twofa" ? "active" : ""}
        >
          Two-Factor Authentication
        </button>

        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            style={{ marginLeft: "auto", color: "red" }}
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => setActiveTab("login")}
            style={{ marginLeft: "auto" }}
          >
            Login
          </button>
        )}
      </div>

      <div className="tab-content">
        {!isLoggedIn && activeTab !== "login" && (
          <p>Please login to access other features.</p>
        )}

        {activeTab === "home" && <CryptoTable />}
        {activeTab === "wallet" && isLoggedIn && <Wallet />}
        {activeTab === "payment" && isLoggedIn && (
          <RazorpayPayment amount={paymentAmount} />
        )}
        {activeTab === "twofa" && isLoggedIn && <TwoFactorAuth />}
        {activeTab === "login" && !isLoggedIn && (
          <Login onLoginSuccess={handleLoginSuccess} />
        )}
      </div>

      {/* ✅ ChatBot component is always active (bottom-right) */}
      <ChatBot />
    </div>
  );
};

export default App;