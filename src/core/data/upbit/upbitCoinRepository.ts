import type { CoinRepository } from "../../domain/coinRepository";
import { toCoin } from "./coinMapper";

import { fetchKrwTickers, fetchMarkets } from "./upbitApi";

export const upbitCoinRepository: CoinRepository = {
  getKrwCoins: async () => {
    const [markets, tickers] = await Promise.all([
      fetchMarkets(),
      fetchKrwTickers(),
    ]);
    const names = new Map(markets.map((m) => [m.market, m.korean_name]));

    return tickers.map((t) => toCoin(t, names.get(t.market) ?? t.market));
  },
};
