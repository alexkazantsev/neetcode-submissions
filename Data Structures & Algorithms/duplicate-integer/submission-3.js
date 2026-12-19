class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let map = {}

        for (let n of nums) {
            if (Object.hasOwn(map, n)) {
                return true
            }

            map[n] = true
        }

        return false
    }
}
