class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let total = 1;
        let cnt = 0;

        for (let i = 0; i < nums.length; i++) {
            let n = nums[i];

            if (n === 0) {
                cnt++

                continue;
            }

            total *= nums[i];
        }

        console.log('total: ', total)

        return nums.map((n) => {

            if (cnt > 1) {
                return 0
            }

            if (cnt === 1) {
                if (n === 0) {
                    return total
                }

                return 0
            }

            return total / n
            
        });
    }
}
