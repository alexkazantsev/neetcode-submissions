class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let len = height.length
        let L = 0
        let R = len - 1
        let maxL = height[L]
        let maxR = height[R]
        let res = 0

        while (L < R) {
            if (maxL <= maxR) {
                L++

                maxL = Math.max(maxL, height[L])
                res += maxL - height[L]

                continue
            }

            R--

            maxR = Math.max(maxR, height[R])
            res += maxR - height[R]
        }

        return res
    }
}
