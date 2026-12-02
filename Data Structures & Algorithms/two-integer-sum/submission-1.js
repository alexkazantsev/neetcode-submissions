class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const N = nums.length
        const map = new Map()

        for (let i = 0; i < N; i++) {
            const compl = target - nums[i]

            if (map.has(compl)) {
                return [i, map.get(compl)]
            }

            map.set(nums[i], i)
        }

        return [-1, -1]
    }
}
