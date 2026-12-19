class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, k) {
        let map = {}
        let len = nums.length

        for (let i = 0; i < len; i++) {
            let n = nums[i]
            
            if (Object.hasOwn(map, k - n)) {
                return [i , map[k - n]]
            }

            map[n] = i
        }

        return [-1, -1]
    }
}
