import { upbitCoinRepository } from "./data/upbit/upbitCoinRepository";
import type { CoinRepository } from "./domain/coinRepository";

export const coinRepository: CoinRepository = upbitCoinRepository;
