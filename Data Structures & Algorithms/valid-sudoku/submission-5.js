class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        if (!this.checkBoard(board)) {
            return false
        }

        for (let i = 0; i < 9; i += 3) {
            for (let j = 0; j < 9; j += 3) {
                if (!this.checkPart(i, j, board)) {
                    return false
                }
            }
        }

        return true
    }

    checkBoard(b) {
        for (let i = 0; i < 9; i++) {
            let set = {}

            for (let j = 0; j < 9; j++) {
                let val = b[i][j]
                if (val === '.') {
                    continue
                }

                if (set[val]) {
                    return false
                }
                
                set[val] = true
            }
        }

        for (let i = 0; i < 9; i++) {
            let set = {}

            for (let j = 0; j < 9; j++) {
                let val = b[j][i]
                if (val === '.') {
                    continue
                }

                if (set[val]) {
                    return false
                }
                
                set[val] = true
            }
        }

        return true
    }

    checkPart(x, y, b) {
        let set = new Set()
        
        for (let i = x; i < x + 3; i++) {
            for (let j = y; j < y + 3; j++) {
                let val = b[i][j]
                if (val === '.') {
                    continue
                }

                if (set.has(val)) {
                    return false
                }
                
                set.add(val)
            }
        }

        return true
    }
}
