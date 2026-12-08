import type { Coin } from "./coin";

export type CoinRepository = {
  getKrwCoins: () => Promise<Coin[]>;
};
