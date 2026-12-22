class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temps) {
        let len = temps.length
        let res = new Array(len).fill(0)
        let stack = []

        for (let i = 0; i < len; i++) {
            let temp = temps[i]

            if (!stack.length) {
                stack.push({ temp, i })

                continue
            }

            let p = stack.at(-1)

            if (temp <= p.temp) {
                stack.push({ temp, i })

                continue
            }

            while (p && temp > p.temp) {
                res[p.i] = i - p.i
                p = stack.pop()
            }

            if (p) {
                stack.push(p)
            }
            
            stack.push({ temp, i })
        }

        return res
    }
}
