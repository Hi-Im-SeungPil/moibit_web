import type { Coin } from "../model/coin";

export const mockCoins: Coin[] = [
  {
    market: "KRW-BTC",
    symbol: "BTC",
    name: "비트코인",
    price: 63441000,
    changeRate: -0.11,
    volume24h: 337559669829,
    openPrice: 63508000,
    highPrice: 66244000,
    lowPrice: 62544000,
  },

  {
    market: "KRW-ETH",
    symbol: "ETH",
    name: "이더리움",
    price: 2460000,
    changeRate: 2.5,
    volume24h: 182340000000,
    openPrice: 2400000,
    highPrice: 2495000,
    lowPrice: 2380000,
  },

  {
    market: "KRW-XRP",
    symbol: "XRP",
    name: "리플",
    price: 1850,
    changeRate: 0,
    volume24h: 95120000000,
    openPrice: 1850,
    highPrice: 1910,
    lowPrice: 1805,
  },
];
