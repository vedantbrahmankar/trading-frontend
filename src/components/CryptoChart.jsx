import { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "../styles/main.css";

const CryptoChart = () => {
  const [chartData, setChartData] = useState([]);
  const [ethChange, setEthChange] = useState(0);

  useEffect(() => {
    // Fetch Bitcoin chart data
    axios
      .get("https://api.coingecko.com/api/v3/coins/bitcoin/market_chart", {
        params: {
          vs_currency: "usd",
          days: 1,
          interval: "hourly",
        },
      })
      .then((response) => {
        const prices = response.data.prices.map(price => ({
          time: new Date(price[0]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          price: price[1],
        }));
        setChartData(prices);
      })
      .catch((error) => console.error("Error fetching Bitcoin chart:", error));

    // Fetch Ethereum 24h change
    axios
      .get("https://api.coingecko.com/api/v3/coins/ethereum")
      .then((response) => {
        setEthChange(response.data.market_data.price_change_percentage_24h);
      })
      .catch((error) => console.error("Error fetching Ethereum data:", error));
  }, []);

  return (
    <div className="chart-container">
      <h3>Price Chart</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <XAxis dataKey="time" />
          <YAxis domain={['auto', 'auto']} />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#00FF00" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>

      <p style={{ color: ethChange < 0 ? "red" : "green" }}>
        ETH {ethChange < 0 ? "↓" : "↑"} {ethChange?.toFixed(2)}%
      </p>
    </div>
  );
};

export default CryptoChart;
