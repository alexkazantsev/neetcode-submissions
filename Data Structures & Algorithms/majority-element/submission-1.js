class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let res = nums[0]
        let count = 1
        let len = nums.length

        for (let i = 1; i < len; i++) {
            let num = nums[i]
            
            if (num === res) {
                count++

                continue
            }

            count--

            if (count < 0) {
                res = num
                count = 1
            }
        }

        return res
    }
}
