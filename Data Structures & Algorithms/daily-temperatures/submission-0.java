class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
    int N = temperatures.length;
    int[] result = new int[N];
    Stack<int[]> stack = new Stack<>();
    
    for (int i = 0; i < N; i++) {
      int current = temperatures[i];
      
      while (!stack.isEmpty() && current > stack.peek()[0]) {
        int[] temp = stack.pop();
        result[temp[1]] = i - temp[1];
      }
      
      stack.push(new int[]{current, i});
    }
    
    return result;
  }
}
