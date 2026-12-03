class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        let len = nums.length
        let m = Math.floor(len / 3)
        let map = {}
        let res = new Set()

        for (let num of nums) {
            if (!map[num]) {
                map[num] = 0
            }

            map[num]++

            if (map[num] > m) {
                res.add(num)
            }
        }

        return [...res]
    }
}
