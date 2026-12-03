class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        let len = nums.length
        let maj = Math.floor(len / 3)
        let temp = [{k: null, c: 0}, {k: null, c: 0}]
        let [L, R] = [...temp]

        for (let num of nums) {
            if (L.k === num) {
                L.c++
            } else if (R.k === num){
                R.c++
            } else if (L.c === 0) {
                L.k = num
                L.c = 1
            } else if (R.c === 0) {
                R.k = num
                R.c = 1
            } else {
                L.c--
                R.c--
            }
        }

        let filter = ({k}) => {
            let count = nums.reduce((p, c) => c === k ? p + 1 : p, 0)

            return count > maj
        }

        return temp.filter(filter).map(({k}) => k)

    }
}
