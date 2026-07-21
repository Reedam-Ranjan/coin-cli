import { fetchTopCoins } from "./src/api.js";
import { printTable } from "./src/table.js";

async function main() {
  try {
    const coins = await fetchTopCoins();
    printTable(coins);
  } catch (error) {
    console.error("Failed to fetch crypto prices:", error.message);
    process.exit(1);
  }
}

main();
