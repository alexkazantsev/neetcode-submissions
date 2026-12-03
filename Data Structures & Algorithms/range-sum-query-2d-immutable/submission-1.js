class NumMatrix {
    temp = []
    /**
     * @param {number[][]} matrix
     */
    constructor(matrix) {
        const R = matrix.length
        const C = matrix[0].length

        this.temp = new Array(R + 1).fill().map(() => new Array(C + 1).fill(0))
        
        for (let i = 0; i < R; i++) {
            let prefix = 0

            for (let j = 0; j < C; j++) {
                prefix += matrix[i][j]
                let above = this.temp[i][j + 1]
                this.temp[i + 1][j + 1] = prefix + above
            }
        }
    }

    /**
     * @param {number} row1
     * @param {number} col1
     * @param {number} row2
     * @param {number} col2
     * @return {number}
     */
    sumRegion(row1, col1, row2, col2) {
        let r1 = row1 + 1
        let r2 = row2 + 1
        let c1 = col1 + 1
        let c2 = col2 + 1

        let br = this.temp[r2][c2]
        let tl = this.temp[r1 - 1][c1 - 1]
        let above = this.temp[r1 - 1][c2]
        let left = this.temp[r2][c1 - 1]

        return br - above - left + tl
    }
}

/**
 * Your NumMatrix object will be instantiated and called as such:
 * var obj = new NumMatrix(matrix)
 * var param_1 = obj.sumRegion(row1,col1,row2,col2)
 */
