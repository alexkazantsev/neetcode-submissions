class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(n, t) {
        let len = n.length
        let L = 0
        let R = len - 1

        while (L < R) {
            if (n[L] + n[R] > t) {
                R--
                continue
            }

            if (n[L] + n[R] < t) {
                L++
                continue
            }

            return [L + 1, R + 1]
        }

        return [-1, -1]
    }
}
