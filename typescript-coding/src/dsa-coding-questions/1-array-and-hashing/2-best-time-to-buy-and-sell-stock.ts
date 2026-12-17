function maxProfit(prices: number[]): number {
  let minPrice = prices[0]!;
  let maxProfit = 0;

  for (let i = 1; i < prices.length; i++) {
    const profit = prices[i]! - minPrice;

    minPrice = Math.min(minPrice, prices[i]!);
    maxProfit = Math.max(maxProfit, profit);
  }
  return maxProfit;
}

// const prices = [7, 1, 5, 3, 6, 4];
const prices = [7, 6, 4, 3, 1];

console.log(maxProfit(prices));
