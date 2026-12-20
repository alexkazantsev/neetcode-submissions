class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(h) {
        let len = h.length
        let L = 0
        let R = len - 1
        let ML = h[L]
        let MR = h[R]
        let res = 0

        while (L < R) {
            if (ML <= MR) {
                L++
                res += Math.max(ML - h[L], 0)
                ML = Math.max(ML, h[L])

                continue
            }

            R--
            res += Math.max(MR - h[R], 0)
            MR = Math.max(MR, h[R])
        }
        
        return res
    }
}
