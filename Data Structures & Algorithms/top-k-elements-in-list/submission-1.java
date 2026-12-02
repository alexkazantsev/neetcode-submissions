class Solution {
    public int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> map = new HashMap<>();
    PriorityQueue<Map.Entry<Integer, Integer>> heap = new PriorityQueue<>(Comparator.comparingInt(Map.Entry::getValue));
    int[] result = new int[k];

    for (int n : nums) {
      map.put(n, map.getOrDefault(n, 0) + 1);
    }

    for (Map.Entry<Integer, Integer> entry : map.entrySet()) {
      heap.offer(entry);

      if (heap.size() > k) {
        heap.poll();
      }
    }

    for (int i = 0; i < k; i++) {
      Map.Entry<Integer, Integer> entry = heap.poll();
      result[i] = Objects.requireNonNull(entry).getKey();
    }

    return result;
  }
}
