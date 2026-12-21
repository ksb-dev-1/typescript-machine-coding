function secondLargest(nums: number[]): number {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for(const num of nums) {
    if(num > largest) {
      secondLargest = largest;
      largest = num;
    }
    else if(num > secondLargest && num < largest) {
      secondLargest = num;
    }
  }
  return secondLargest === -Infinity ? -1: secondLargest;
}

const nums = [12, 1, 35, 10, 34, 1];
// const nums = [10, 10, 10, 10, 10];

console.log(secondLargest(nums));
