class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let map = {']': '[', '}': '{', ')': '('}
        let stack = []

        for (let ch of s) {
            if (!map[ch]) {
                stack.push(ch)

                continue
            }

            if (stack.pop() !== map[ch]) {
                return false
            }
        }

        return stack.length === 0
    }
}
