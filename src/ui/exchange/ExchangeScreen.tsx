import { mockCoins } from "../../core/mock/coins";
import CoinRow from "./CoinRow";
import "./exchange.css";
import searchIcon from "../../assets/search.svg";
import { useState } from "react";

function ExchangeScreen() {
  const [keyword, setKeyword] = useState("");

  return (
    <div>
      <div className="coin-search-section">
        <img src={searchIcon} alt="" width={20} height={20} />
        <input
          className="coin-search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="코인명/ 초성 / 심볼 검색"
        />
      </div>
      <ul className="coin-list">
        {mockCoins
          .filter(
            (coin) =>
              coin.name.toUpperCase().includes(keyword.toUpperCase()) ||
              coin.symbol.toUpperCase().includes(keyword.toUpperCase()),
          )
          .map((coin) => (
            <CoinRow key={coin.market} coin={coin} />
          ))}
      </ul>
    </div>
  );
}

export default ExchangeScreen;
