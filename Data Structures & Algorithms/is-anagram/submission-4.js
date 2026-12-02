class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const map = {}

        if (s.length !== t.length) return false

        for (let i = 0; i < s.length; i++) {
            const ch = s[i]

            map[ch] = map[ch] ? map[ch] + 1 : 1
        }

        for (let i = 0; i < t.length; i++) {
            const ch = t[i]

            if (!map[ch]) return false

            if (map[ch]) {
                map[ch]--
            }
        }

        return true
    }
}
