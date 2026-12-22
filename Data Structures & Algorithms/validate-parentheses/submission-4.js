class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let map = { ')': '(', ']': '[', '}': '{' }
        let stack = []
        let i = 0
        let l = s.length

        while (i < l) {
            if (!(s[i] in map)) {
                stack.push(s[i])
                i++

                continue
            }

            let p = stack.at(-1)

            if (p !== map[s[i]]) {
                return false
            }

            stack.pop()
            i++
        }

        return stack.length === 0
    }
}
