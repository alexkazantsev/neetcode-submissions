class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int N = numbers.length;
        int L = 0, R = N - 1;

        while (L < R) {
            int sum = numbers[L] + numbers[R];

            if (sum == target) {
                break;
            }

            if (sum > target) {
                R--;
            }

            if (sum < target) {
                L++;
            }
        }

        return new int[]{L + 1, R + 1};
    }
}
