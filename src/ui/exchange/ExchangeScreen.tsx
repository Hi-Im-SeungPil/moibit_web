import { useExchange } from "../../core/presentation/useExchange";
import CoinRow from "./CoinRow";
import searchIcon from "../../assets/search.svg";
import "./exchange.css";
import sortNone from "../../assets/sort-none.svg";

function ExchangeScreen() {
  const { coins, isPending, isError, keyword, setKeyword } = useExchange();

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

      <div className="coin-sort-section">
        <div className="coin-warning-section">
          <span>유의</span>
          <span>주의</span>
        </div>

        <button className="sort-current-price">
          <div>현재가</div>
          <img src={sortNone} alt="" width={11} height={11} />
        </button>

        <button className="sort-change">
          <span>변동</span>
          <img src={sortNone} alt="" width={11} height={11} />
        </button>

        <button className="sort-volume">
          <span>거래량</span>
          <img src={sortNone} alt="" width={11} height={11} />
        </button>
      </div>

      {isPending && <p>불러오는 중...</p>}
      {isError && <p>시세를 불러오지 못했어요.</p>}

      <ul className="coin-list">
        {coins.map((coin) => (
          <CoinRow key={coin.market} coin={coin} />
        ))}
      </ul>
    </div>
  );
}

export default ExchangeScreen;
