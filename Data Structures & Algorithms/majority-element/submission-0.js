class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let l = nums.length
        let m = Math.floor(l / 2)
        let map = {}

        for (let n of nums) {
            if (!map[n]) {
                map[n] = 0
            }

            map[n]++

            if (map[n] > m) {
                return n
            }
        }
    }
}
