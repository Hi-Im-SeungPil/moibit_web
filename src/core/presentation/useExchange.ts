import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { coinRepository } from "../di";
import { searchCoins } from "../domain/searchCoins";

export function useExchange() {
  const [keyword, setKeyword] = useState("");

  const { data, isPending, isError } = useQuery({
    queryKey: ["coins", "KRW"],
    queryFn: () => coinRepository.getKrwCoins(),
  });

  const coins = searchCoins(data ?? [], keyword);

  return { coins, isPending, isError, keyword, setKeyword };
}
