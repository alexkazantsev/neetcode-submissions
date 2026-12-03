class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let len = prices.length
        let L = 0
        let R = 1
        let profit = 0
        let prev = 0

        while(R < len) {
            let pL = prices[L]
            let pR = prices[R]
            let d = pR - pL

            if (d > 0 && d >= prev) {
                R++
                prev = d

                continue
            }

            if (d < prev) {
                profit += prev
                prev = 0

                L = R
                R++

                continue
            }

            if (d <= 0) {
                L = R
                R++

                continue
            }
        }

        return profit + prev
    }
}
