class Solution {
    public int maxArea(int[] heights) {
        int N = heights.length;
        int L = 0, R = N - 1;
        int result = 0;

        while (L < R) {
            int LV = heights[L];
            int RV = heights[R];
            int base = Math.min(LV, RV);
            
            result = Math.max(result, base * (R - L));
            
            if (LV > RV) R--;
            if (LV < RV) L++;
            if (LV == RV) {
                L++;
                R--;
            }
        }

        return result;
    }
}
