import React from "react";

const CryptoRow = ({ coin, previousPrice }) => {
  const priceChange = coin.current_price - previousPrice;
  const color = priceChange > 0 ? "green" : priceChange < 0 ? "red" : "white";

  return (
    <tr style={{ color }}>
      <td>{coin.name}</td>
      <td>{coin.symbol.toUpperCase()}</td>
      <td>${coin.current_price.toLocaleString()}</td>
      <td>{coin.price_change_percentage_24h.toFixed(2)}%</td>
    </tr>
  );
};

export default CryptoRow;
