class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let len = nums.length
        let buckets = new Array(len + 1).fill(0).map(() => ([]))
        let map = {}
        let result = []

        for (let num of nums) {
            map[num] = (map[num] || 0) + 1
        }

        for (let k in map) {
            buckets[map[k]].push(+k)
        }

        for (let i = len; i >= 0; i--) {
            let bucket = buckets[i]

            for (let el of bucket) {
                if (result.length === k) {
                    return result
                }

                result.push(el)
            }
        }

        return result

    }
}
