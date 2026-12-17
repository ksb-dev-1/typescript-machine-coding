// function containsDuplicate(nums: number[]): boolean {
//     return nums.some((num, index) => nums.indexOf(num) !== index);
// }

function containsDuplicate(nums: number[]): boolean {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    map.set(nums[i], (map.get(nums[i]) ?? 0) + 1);
  }

  for (const [key, value] of map) {
    if (map.get(key) > 1) return true;
  }
  return false;
}

const nums = [1, 2, 3, 1];
// const nums = [1, 2, 3, 4];
// const nnums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2];
console.log(containsDuplicate(nums));
