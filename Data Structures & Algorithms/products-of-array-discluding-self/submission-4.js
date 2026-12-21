class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let len = nums.length
        let res = new Array(len).fill(1)
        let suffix = 1

        for (let i = 1; i < len; i++) {
            res[i] = res[i - 1] * nums[i - 1]
        }

        for (let i = len - 1; i >=0; i--) {
            res[i] *= suffix
            suffix *= nums[i]
        }

        return res
    }
}
