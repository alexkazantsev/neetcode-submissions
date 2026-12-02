class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = {};
        const len = nums.length;
        const bucket = new Array(len).fill(0).map(() => []);
        const out = [];

        for (const num of nums) {
            if (!Object.hasOwn(map, num)) {
                map[num] = 1;
            } else {
                map[num]++;
            }
        }

        for (const [key, value] of Object.entries(map)) {
            bucket[value - 1].push(key);
        }

        for (let i = len - 1; i >= 0; i--) {
            let b_len = bucket[i].length;

            if (b_len === 0) continue;

            for (let j = 0; j < b_len; j++) {
                out.push(bucket[i][j]);

                if (out.length === k) {
                    return out;
                }
            }
        }

        return out;
    }
}
