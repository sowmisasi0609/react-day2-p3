import React, { useState, useEffect } from "react";
import CryptoList from "./components/CryptoList";
import "./styles.css";

const App = () => {
  const [cryptoList, setCryptoList] = useState([]);
  const [previousPrices, setPreviousPrices] = useState({});
  const [lastUpdated, setLastUpdated] = useState(null);
  const [error, setError] = useState(null);

  const fetchCryptoData = async () => {
    try {
      const response = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
      );
      if (!response.ok) throw new Error("Failed to fetch data");
      const data = await response.json();

      // Store previous prices for comparison
      const prices = {};
      cryptoList.forEach((coin) => {
        prices[coin.id] = coin.current_price;
      });

      setPreviousPrices(prices);
      setCryptoList(data);
      setLastUpdated(new Date().toLocaleTimeString());
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchCryptoData(); // initial fetch

    const interval = setInterval(() => {
      fetchCryptoData();
    }, 10000); // fetch every 10 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div className="app-container">
      <h1>Live Cryptocurrency Tracker</h1>
      <button className="refresh-btn" onClick={fetchCryptoData}>
        Refresh Now
      </button>
      {error && <p className="error">{error}</p>}
      <CryptoList cryptoList={cryptoList} previousPrices={previousPrices} />
      {lastUpdated && <p>Last Updated: {lastUpdated}</p>}
    </div>
  );
};

export default App;

