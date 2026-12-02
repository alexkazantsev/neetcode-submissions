class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        var l = 9

        // row
        for (let i = 0; i < l; i++) {
            let set = new Set()

            for (let j = 0; j < l; j++) {
                let v = board[i][j]

                if (v === '.') {
                    continue
                }

                if (set.has(v)) {
                    return false
                }
                
                set.add(v)
            }
        }

        // col
        for (let i = 0; i < l; i++) {
            let set = new Set();

            for (let j = 0; j < l; j++) {
                let v = board[j][i]

                if (v === '.') {
                    continue
                }

                if (set.has(v)) {
                    return false
                }
                
                set.add(v)
            }
        }

        // sub
        /**
         * 0,0
         */
        let map = {}
        for (let r = 0; r < l - 1; r++) {
            for (let c = 0; c < l - 1; c++) {
                let ri = Math.floor(r / 3)
                let ci = Math.floor(c / 3)
                let k = [ri, ci].join('')
                let val = board[r][c]

                if (val === '.') {
                    continue
                }

                if (!Object.hasOwn(map, k)) {
                    map[k] = new Set()
                }

                if (map[k].has(val)) {
                    return false
                }

                map[k].add(val)
            }
        }

        return true
    }
}
