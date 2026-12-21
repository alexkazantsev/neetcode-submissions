class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let len = nums.length
        let a = Array.from({length: len + 1}, () => [])
        let map = {}
        let response = []

        for (let n of nums) {
            map[n] = map[n] ? map[n] + 1 : 1
        }

        for (let [k, v] of Object.entries(map)) {
            a[v].push(+k)
        }

        for (let i = a.length - 1; i >= 0; i--) {
            for (let j = 0; j < a[i].length; j++) {
                if (response.length === k) {
                    return response
                }

                response.push(a[i][j])
            }
        }

        return response
    }
}
