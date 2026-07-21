const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=5&page=1&price_change_percentage=24h";

export async function fetchTopCoins() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`CoinGecko API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}
