import type { TickerRes } from "./dto/tickerRes";

export function toCoin(ticker: TickerRes, name: string) {
  return {
    market: ticker.market,
    symbol: ticker.market.split("-")[1],
    name,
    price: ticker.trade_price,
    changeRate: ticker.signed_change_rate * 100,
    volume24h: ticker.acc_trade_price_24h,
    openPrice: ticker.opening_price,
    highPrice: ticker.high_price,
    lowPrice: ticker.low_price,
  };
}
