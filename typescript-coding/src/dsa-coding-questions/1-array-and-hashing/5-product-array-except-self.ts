// function productExceptSelf(nums: number[]): number[] {
//   const left = [];
//   const right = [];
//   const res = [];

//   let prefix = 1;
//   for (let i = 0; i < nums.length; i++) {
//     left[i] = prefix;
//     prefix *= nums[i]!;
//   }

//   let suffix = 1;
//   for (let i = nums.length - 1; i >= 0; i--) {
//     right[i] = suffix;
//     suffix *= nums[i]!;
//   }

//   for (let i = 0; i < nums.length; i++) {
//     res[i] = left[i]! * right[i]!;
//   }
//   return res;
// }

function productExceptSelf(nums: number[]): number[] {
  const res: number[] = [];

  let prefix = 1;

  for (let i = 0; i < nums.length; i++) {
    res[i] = prefix;
    prefix *= nums[i]!;
  }

  let suffix = 1;

  for (let i = nums.length - 1; i >= 0; i--) {
    res[i]! *= suffix;
    suffix *= nums[i]!;
  }
  return res;
}

const nums = [1, 2, 3, 4];
// const nums = [-1, 1, 0, -3, 3];

console.log(productExceptSelf(nums));
