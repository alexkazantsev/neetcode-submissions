class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let set = new Set()
        let res = 0

        for (let n of nums) {
            set.add(n)
        }

        for (let i = 0; i < nums.length; i++) {
            let n = nums[i]
            if (!set.has(n - 1)) {
                let t = 1

                while (set.has(n + 1)) {
                    t++
                    n++
                }

                res = Math.max(res, t)
            }
        }

        return res
    }
}
