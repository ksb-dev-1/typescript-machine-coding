function rotate(nums: number[], k: number): number[] {
    k = k % nums.length;

    reverse(0, nums.length - 1, nums);
    reverse(0, k - 1, nums);
    reverse(k, nums.length - 1, nums);

    return nums
};

function reverse(start: number, end: number, nums: number[]): void {
    while(start < end) {
        const temp = nums[start];
        nums[start] = nums[end]!;
        nums[end] = temp!;
        start++;
        end--;
    }
}

const nums = [1, 2, 3, 4, 5, 6, 7];
const k = 8;

console.log(rotate(nums, k))
