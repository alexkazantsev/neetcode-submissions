class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        let stack = []
        let tuples = position.map((p, i) => ([p, speed[i]]))
            .sort((a, b) => b[0] - a[0])

        for (let [p, s] of tuples) {
            let t = (target - p) / s

            if (!stack.length) {
                stack.push(t)

                continue
            }

            let prev = stack.at(-1)
            if (t > prev) {
                stack.push(t)
            }
        }

        return stack.length
    }
}
