class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        var map = {}
        
        if (s.length !== t.length) {
            return false
        }

        for (let i = 0; i < s.length; i++) {
            let ch = s[i]
            if (map[ch]) {
                map[ch]++
            } else {
                map[ch] = 1
            }
        }

        for (let i = 0; i < t.length; i++) {
            let ch = t[i]

            if (map[ch]) {
                map[ch]--

                continue
            } 

            return false
        }

        return true
    }
}
