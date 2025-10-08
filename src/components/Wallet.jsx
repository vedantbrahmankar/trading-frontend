// src/components/Wallet.jsx
import React, { useState } from "react";

const Wallet = () => {
  const [balance, setBalance] = useState(1000); // Initial balance
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const handleDeposit = () => {
    setBalance(balance + parseFloat(depositAmount));
    setDepositAmount(""); // Clear input
  };

  const handleWithdraw = () => {
    if (withdrawAmount <= balance) {
      setBalance(balance - parseFloat(withdrawAmount));
      setWithdrawAmount(""); // Clear input
    } else {
      alert("Insufficient balance!");
    }
  };

  return (
    <div className="wallet-container">
      <h2>Wallet Balance: ${balance.toFixed(2)}</h2>

      <div>
        <input
          type="number"
          value={depositAmount}
          onChange={(e) => setDepositAmount(e.target.value)}
          placeholder="Deposit Amount"
        />
        <button onClick={handleDeposit}>Deposit</button>
      </div>

      <div>
        <input
          type="number"
          value={withdrawAmount}
          onChange={(e) => setWithdrawAmount(e.target.value)}
          placeholder="Withdraw Amount"
        />
        <button onClick={handleWithdraw}>Withdraw</button>
      </div>
    </div>
  );
};

export default Wallet;
