// src/components/CryptoTable.jsx

import { useEffect, useState } from "react";
import axios from "axios";
import Chart from "./Chart";
import "../styles/main.css";

const CryptoTable = () => {
  const [coins, setCoins] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState("");
  const [coinChartData, setCoinChartData] = useState([]);

  useEffect(() => {
    // Fetch top 10 coins on load
    axios
      .get("https://api.coingecko.com/api/v3/coins/markets", {
        params: {
          vs_currency: "usd",
          order: "market_cap_desc",
          per_page: 10,
          page: 1,
          sparkline: false,
        },
      })
      .then((response) => {
        setCoins(response.data);
        setSelectedCoin(response.data[0].id); // Set first coin as default
      })
      .catch((error) => console.error("Error fetching coins:", error));
  }, []);

  useEffect(() => {
    if (selectedCoin) {
      // Fetch 7 days historical price for selected coin
      axios
        .get(`https://api.coingecko.com/api/v3/coins/${selectedCoin}/market_chart`, {
          params: {
            vs_currency: "usd",
            days: 7,
          },
        })
        .then((response) => {
          const prices = response.data.prices.map((price) => ({
            time: new Date(price[0]).toLocaleDateString(),
            value: price[1],
          }));
          setCoinChartData(prices);
        })
        .catch((error) => console.error("Error fetching chart data:", error));
    }
  }, [selectedCoin]);

  return (
    <div className="container">
      <h1>Crypto Dashboard</h1>

      {/* Dropdown */}
      <div className="dropdown">
        <select value={selectedCoin} onChange={(e) => setSelectedCoin(e.target.value)}>
          {coins.map((coin) => (
            <option key={coin.id} value={coin.id}>
              {coin.name}
            </option>
          ))}
        </select>
      </div>

      {/* Chart */}
      <div className="chart-area">
        <Chart chartData={coinChartData} />
      </div>

      {/* Crypto Table */}
      <div className="table-header">
        <span>Coin</span>
        <span>Symbol</span>
        <span>Volume</span>
        <span>Market Cap</span>
        <span>Price Change (%)</span>
        <span>Price</span>
      </div>

      {coins.map((coin, index) => (
        <div key={index} className="table-row">
          <span>
            <img src={coin.image} alt={coin.name} width="20" /> {coin.name}
          </span>
          <span>{coin.symbol.toUpperCase()}</span>
          <span>{coin.total_volume.toLocaleString()}</span>
          <span>{coin.market_cap.toLocaleString()}</span>
          <span>{coin.price_change_percentage_24h?.toFixed(2)}</span>
          <span>${coin.current_price.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default CryptoTable;
