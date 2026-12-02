class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let map = {}
        let out = []

        for (let str of strs) {
            let sorted = str.split('').sort().join('')

            if (!Object.hasOwn(map, sorted)) {
                map[sorted] = [str]

                continue
            }

            map[sorted] = [...map[sorted], str]
        }

        for (let a in map) {
            out.push(map[a])
        }

        return out
    }
}
