class Solution {
    public boolean isPalindrome(String s) {
        char[] chars = s.toLowerCase()
        .replaceAll("[^a-zA-Z0-9]", "")
        .toCharArray();

        int N = chars.length;
        int L = 0, R = N - 1;

        while (L < R) {
            if (chars[L] != chars[R]) {
                return false;
            }

            L++;
            R--;
        }

        return true;
    }
}
