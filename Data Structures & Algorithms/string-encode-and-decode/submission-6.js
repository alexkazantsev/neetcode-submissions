class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        if (strs.length === 0) {
            return ''
        }

        let sizes = strs.map(str => str.length)
        let result = sizes.join(',') + ',#' + strs.join('')

        console.log('result: ', result)

        return result
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        if (!str) {
            return []
        }

        let [L, R] = str.split(',#')
        let sizes = L.split(',').map(s => +s)
        let result = []
        let i = 0;

        for (let s of sizes) {
            result.push(R.substring(i, s + i));
            i += s
        }

        return result
    }
}
