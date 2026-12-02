class Solution {
    public int longestConsecutive(int[] nums) {
    Set<Integer> visited = new HashSet<>();
    Map<Integer, Map.Entry<Integer, Integer>> map = new HashMap<>();
    int result = 0;

    for (int num : nums) {
      if (visited.contains(num)) {
        continue;
      }

      visited.add(num);

      int L = num, R = num;

      if (map.containsKey(num + 1)) {
        R = map.get(num + 1).getKey();
      }

      if (map.containsKey(num - 1)) {
        L = map.get(num - 1).getValue();
      }

      map.put(R, Map.entry(R, L));
      map.put(L, Map.entry(R, L));

      result = Math.max(result, R - L + 1);
    }
    
    return result;
  }
}
