function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];

    if (current === undefined) continue;

    const remainder = target - current;

    if (map.has(remainder)) {
      return [map.get(remainder)!, i];
    }
    map.set(current, i);
  }
  return [];
}

console.log(twoSum([3, 3], 6)); // [0, 1]
