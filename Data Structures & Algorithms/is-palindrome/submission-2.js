class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let test = ch => /[A-Za-z0-9]/i.test(ch)
        let len = s.length
        let L = 0
        let R = len - 1

        while (L < R) {
            while (L < R && !test(s[L])) { 
                L++
                continue
            }

            while (L < R && !test(s[R])) { 
                R--
                continue
            }

            if (s[L].toLowerCase() !== s[R].toLowerCase()) {
                return false
            }

            L++
            R--
        }

        return true
    }
}
