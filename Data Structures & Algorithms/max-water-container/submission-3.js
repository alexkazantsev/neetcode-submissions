class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let len = heights.length
        let L = 0
        let R = len - 1
        let res = 0

        while (L < R) {
            res = Math.max(res, (R - L) * Math.min(heights[L], heights[R]))

            if (heights[L] < heights[R]) {
                L++

                continue
            }

            R--
        }

        return res
    }
}
