class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let res = []
        let len = nums.length

        nums.sort((a,b) => a - b)

        for (let i = 0; i < len; i++) {
            let L = i + 1
            let R = len - 1
            let k = nums[i]

            if (k === nums[i - 1]) {
                continue
            }

            if (k > 0) {
                break
            }

            while (L < R) {
                let nl = nums[L]
                let nr = nums[R]
                let sum = k + nl + nr

                if (sum === 0) {
                    res.push([k, nl, nr])
                    L++

                    while (nums[L] === nums[L - 1]) {
                        L++
                    }

                    continue
                }

                if (sum < 0) {
                    L++

                    continue
                }

                R--
            }
        }

        return res
    }
}
