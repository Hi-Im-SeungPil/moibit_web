import { mockCoins } from "../../core/mock/coins";
import CoinRow from "./CoinRow";
import "./exchange.css";

function ExchangeScreen() {
  return (
    <ul className="coin-list">
      {mockCoins.map((coin) => (
        <CoinRow key={coin.market} coin={coin} />
      ))}
    </ul>
  );
}

export default ExchangeScreen;
