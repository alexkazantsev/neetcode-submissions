class Solution {
    public int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> map = new HashMap<>();
    PriorityQueue<int[]> heap = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    int[] result = new int[k];

    for (int n : nums) {
      map.put(n, map.getOrDefault(n, 0) + 1);
    }

    for (Map.Entry<Integer, Integer> entry : map.entrySet()) {
      heap.offer(new int[]{entry.getValue(), entry.getKey()});

      if (heap.size() > k) {
        heap.poll();
      }
    }

    for (int i = 0; i < k; i++) {
      result[i] = Objects.requireNonNull(heap.poll())[1];
    }
    
    return result;
  }
}
