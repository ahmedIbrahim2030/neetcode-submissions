class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map = new Map();
        for (let index = 0; index <= nums.length; index++) {
            const next = target - nums[index];
            if(map.has(next)){
                return [index, map.get(next)]
            }else map.set(nums[index], index);
        }
    }
}
