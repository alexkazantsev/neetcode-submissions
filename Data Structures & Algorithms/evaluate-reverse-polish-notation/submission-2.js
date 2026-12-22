class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let isNumber = (s) => /[0-9]/.test(s)
        let stack = []

        for (let t of tokens) {    
            if (isNumber(t)) {
                stack.push(+t)

                continue
            }

            let r = stack.pop()
            let l = stack.pop()
            let res

            switch (t) {
                case "+":
                    res = l + r
                    break
                case "-":
                    res = l - r
                    break
                case "*":
                    res = l * r
                    break
                case "/":
                    res = Math.trunc(l / r)
                    break
            }

            stack.push(res)
        }

        return stack.at(-1)
    }
}
