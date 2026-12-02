class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        const result = [];

    const backtrack = (open, close, current) => {
        if (open === close && open === n) {
            result.push(current);
            return;
        }

        if (open < n) {
            backtrack(open + 1, close, current + '(');
        }

        if (open > close) {
            backtrack(open, close + 1, current + ')');
        }
    }

    backtrack(0, 0, '');

    return result;
    }
}
