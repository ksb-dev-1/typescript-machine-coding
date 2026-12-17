function majorityElement(nums: number[]): number {
  let candidate = 0;
  let count = 0;

  for (const num of nums) {
    if (count === 0) {
      candidate = num;
    }

    if (num === candidate) {
      count++;
    } else {
      count--;
    }
  }
  return candidate;
}

const nums = [1, 2, 1, 2];
// const nums = [3, 2, 3];
// const nums = [2, 2, 1, 1, 1, 2, 2];
console.log(majorityElement(nums));
