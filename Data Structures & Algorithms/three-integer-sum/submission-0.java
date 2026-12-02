class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    int N = nums.length;

    Arrays.sort(nums);

    for (int i = 0; i < N; i++) {
      if (i > 0 && nums[i] == nums[i - 1]) {
        continue;
      }

      int a = nums[i];
      int L = i + 1, R = N - 1;

      while (L < R) {
        int sum = a + nums[L] + nums[R];

        if (sum == 0) {
          result.add(Arrays.asList(a, nums[L], nums[R]));
          R--;

          do {
            L++;
          } while (L < R && nums[L] == nums[L - 1]);
        }

        if (sum > 0) {
          R--;
        }

        if (sum < 0) {
          L++;
        }
      }
    }

    return result;
  }
}
