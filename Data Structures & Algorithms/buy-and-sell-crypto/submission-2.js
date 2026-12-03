class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let len = prices.length
        let p = 0
        let l = 0
        let r = 1

        while (r < len) {
            let diff = prices[r] - prices[l]

            console.log(l, r, diff, p)

            if (diff > 0) {
                p = Math.max(p, diff)
                r++

                continue
            }

            l = r
            r++
        }

        return p
    }
}
