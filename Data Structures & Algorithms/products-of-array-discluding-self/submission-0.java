class Solution {
    public int[] productExceptSelf(int[] nums) {
    int N = nums.length;
    int[] result = new int[N];

    Arrays.fill(result, 1);

    int L = 1;
    for (int i = 0; i < N; i++) {
      result[i] *= L;
      L *= nums[i];
    }

    int R = 1;
    for (int i = N - 1; i >= 0; i--) {
      result[i] *= R;
      R *= nums[i];
    }

    return result;
  }
}  
