class Solution {
    separator = '$#'
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let out = ''

        for (let str of strs) {
            let l = str.length

            out += `${l},${str}${this.separator}`
        }

        return out
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let out = []
        let pairs = str.split(this.separator).filter(Boolean)

        console.log(pairs)
        
        for (let pair of pairs) {
            let word = ''
            let i = pair.indexOf(',') + 1

            while (i < pair.length) {
                word += pair[i]
                i++
            }

            out.push(word)
        }

        return out
    }
}
