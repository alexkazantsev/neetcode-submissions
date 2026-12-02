class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        var set = new Set()
        var max = 0

        for (let num of nums) {
            set.add(num)
        }

        for (let i = 0; i < nums.length; i++) {
            if (set.has(nums[i] - 1)) {
                continue
            }

            let k = 0
            let next = nums[i]

            while(set.has(next)) {
                k++
                next++
            }

            max = Math.max(max, k)
        }

        return max
    }
}
