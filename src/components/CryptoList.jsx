import React from "react";
import CryptoRow from "./CryptoRow";

const CryptoList = ({ cryptoList, previousPrices }) => {
  return (
    <table className="crypto-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Symbol</th>
          <th>Price</th>
          <th>24h Change</th>
        </tr>
      </thead>
      <tbody>
        {cryptoList.map((coin) => (
          <CryptoRow
            key={coin.id}
            coin={coin}
            previousPrice={previousPrices[coin.id] || coin.current_price}
          />
        ))}
      </tbody>
    </table>
  );
};

export default CryptoList;
