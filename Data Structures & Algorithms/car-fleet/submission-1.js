class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        let cars = position
            .map((p, i) => ({ p, i: speed[i], t: (target - p) / speed[i] }))
            .sort((a, b) => b.p - a.p)
        let stack = []

        console.log('cars: ', cars)

        for (let car of cars) {
            if (!stack.at(-1)) {
                stack.push(car)

                continue
            }

            let p = stack.at(-1)

            if (car.t <= p.t) {
                continue
            }

            stack.push(car)
        }

        return stack.length
    }
}
