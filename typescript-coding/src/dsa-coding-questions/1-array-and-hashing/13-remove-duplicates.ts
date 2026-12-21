function removeDuplicates(nums: number[]): number {
    if(nums.length === 0) return 0;

    let index = 1;

    for(let i = 1; i < nums.length; i++) {
        if(nums[index - 1] !== nums[i]) {
            nums[index++] = nums[i]!;
        }
    }
    return index;
};

const nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];
console.log(removeDuplicates(nums));
