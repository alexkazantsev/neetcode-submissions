class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let len = nums.length
        let K = 0
        let res = new Set()

        nums = nums.toSorted((a, b) => a - b)

        while (nums[K] <= 0 && K < len) {
            let L = K + 1
            let R = len - 1

            while (L < R) {
                if (nums[K] + nums[L] + nums[R] > 0) {
                    R--
                    continue
                }
                
                if (nums[K] + nums[L] + nums[R] < 0) {
                    L++
                    continue
                }

                res.add([nums[K], nums[L], nums[R]].join(','))

                L++
                R--
            }

            K++
        }

        return Array.from(res).map(s => s.split(','))
    }
}
