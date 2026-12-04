class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(t) {
        let N = t.length
        let result = new Array(N).fill(0)
        let stack = []

        for (let i = 0; i < N; i++) {
            while (stack.length && t[i] > t[stack.at(-1)]) {
                let top = stack.pop()
                result[top] = i - top
            }
            
            stack.push(i)
        }

        return result
    }
}
