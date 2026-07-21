import { formatPrice, formatChange } from "./format.js";

export function printTable(coins) {
  const rows = coins.map((coin) => ({
    Name: coin.name,
    Price: formatPrice(coin.current_price),
    "24h Change": formatChange(coin.price_change_percentage_24h),
  }));

  console.table(rows);
}
