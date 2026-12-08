import axios from "axios";
import type { MarketRes } from "./dto/marketRes";
import type { TickerRes } from "./dto/tickerRes";

const upbit = axios.create({ baseURL: "https://api.upbit.com/v1" });

export async function fetchMarkets() {
  const res = await upbit.get<MarketRes[]>("/market/all");
  return res.data;
}

export async function fetchKrwTickers() {
  const res = await upbit.get<TickerRes[]>("/ticker/all", {
    params: { quote_currencies: "KRW" },
  });
  return res.data;
}
