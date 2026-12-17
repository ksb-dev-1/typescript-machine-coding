function maxSubArray(nums: number[]): number {
  if (nums.length === 0) return 0;

  let currentSum = nums[0]!;
  let maxSum = nums[0]!;

  for (let i = 1; i < nums.length; i++) {
    const current = nums[i]!;

    currentSum = Math.max(current, currentSum + current);
    maxSum = Math.max(currentSum, maxSum);
  }
  return maxSum;
}

const nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
// const nums = [1];
// const nums = [5, 4, -1, 7, 8]

console.log(maxSubArray(nums));
