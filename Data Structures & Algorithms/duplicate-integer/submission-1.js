class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const map = {}

        for (let i = 0; i < nums.length; i++) {
            const n = nums[i]
            if (map[n]) return true
            map[n] = 1
        }

        return false
    }
}
