import type { Coin } from "../../core/domain/coin";

function CoinRow({ coin }: { coin: Coin }) {
  const changeClass =
    coin.changeRate > 0 ? "rise" : coin.changeRate < 0 ? "fall" : "";

  return (
    <li className="coin-row">
      <div>
        <div className="coin-name">{coin.name}</div>
        <div className="coin-symbol">{coin.symbol}</div>
      </div>
      <span className={changeClass}>
        {coin.price.toLocaleString("ko-KR", { maximumFractionDigits: 8 })}
      </span>
      <span className={changeClass}>{coin.changeRate.toFixed(2)}%</span>
      <span>
        {Math.round(coin.volume24h / 1_000_000).toLocaleString("ko-KR")} 백만
      </span>
    </li>
  );
}

export default CoinRow;
