class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let map = {};
        let out = []

        for (let str of strs) {
            let h = new Array(26).fill(0)

            for (let ch of str) {
                let k = ch.charCodeAt() - "a".charCodeAt()
                
                h[k]++
            }

            let hash = h.join(',')

            if (!map[hash]) {
                map[hash] = []
            }

            map[hash].push(str)
        }

        for (let a in map) {
            out.push(map[a])
        }

        return out
    }
}
