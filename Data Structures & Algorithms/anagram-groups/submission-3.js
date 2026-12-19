class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let map = {}
        let p = 'a'.charCodeAt()

        for (let str of strs) {
            let a = new Array(26).fill(0)

            for (let s of str) {
                a[s.charCodeAt() - p]++
            }

            let key = a.join(',')

            if (!Object.hasOwn(map, key)) {
                map[key] = []
            }

            map[key].push(str)
        }

        return Object.values(map)
    }
}
