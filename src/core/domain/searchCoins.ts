import type { Coin } from "./coin";

const CHOSUNG = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";

function getChosung(text: string) {
  return [...text] // 이게 배열인 이유는??? 이러면 "가나다" => [가,나,다] 이렇게 되는건가
    .map((char) => {
      const index = char.charCodeAt(0) - "가".charCodeAt(0);
      const isHangul = index >= 0 && index <= 11171;
      return isHangul ? CHOSUNG[Math.floor(index / 588)] : char;
    })
    .join("");
}

export function searchCoins(coins: Coin[], keyword: string): Coin[] {
  const query = keyword.trim().toUpperCase();

  return coins.filter(
    (coin) =>
      coin.name.toUpperCase().includes(query) ||
      coin.symbol.toUpperCase().includes(query) ||
      getChosung(coin.name).includes(query),
  );
}
