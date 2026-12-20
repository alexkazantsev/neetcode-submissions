class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let str = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
        let len = str.length
        let L = 0
        let R = len - 1

        while (L < R) {
            if (str[L] !== str[R]) {
                return false
            }

            L++
            R--
        }

        return true
    }
}
