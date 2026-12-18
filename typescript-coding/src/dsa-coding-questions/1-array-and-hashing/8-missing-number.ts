function missingNumber(nums: number[]): number {
  const n = nums.length;

  const expectedSum = (n * (n + 1)) / 2;
  const exactSum = nums.reduce((acc, curr) => acc + curr, 0);

  return expectedSum - exactSum;
}

const nums = [3, 0, 1];
// const nums = [0, 1];
// const nums = [9, 6, 4, 2, 3, 5, 7, 0, 1];

console.log(missingNumber(nums));
