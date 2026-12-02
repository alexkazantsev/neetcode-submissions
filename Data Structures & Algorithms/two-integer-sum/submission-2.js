class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = {}

        for (let i = 0; i < nums.length; i++) {
            let num = nums[i]

            let k = target - num

            if (map[k] !== undefined) {
                return [i, map[k]]
            }

            map[num] = i
        }

        return [-1, -1]
    }
}
