class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let map = {}

        if (s.length !== t.length) {
            return false
        }

        for (let n of s) {
            if (!Object.hasOwn(map, n)) {
                map[n] = 0
            }

            map[n]++
        }

        for (let n of t) {
            if (!Object.hasOwn(map, n)) {
                return false
            }

            if (map[n] === 0) {
                return false
            }

            map[n]--
        }

        return true
    }
}
