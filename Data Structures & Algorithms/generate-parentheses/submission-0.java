class Solution {
    public List<String> generateParenthesis(int n) {
    Stack<String> stack = new Stack<>();
    List<String> result = new ArrayList<>();

    backtrack(0, 0, n, result, stack);

    return result;
  }

  private void backtrack(int opened, int closed, int n, List<String> result, Stack<String> stack) {
    if (opened == closed && opened == n) {
      result.add(String.join("", stack));
      return;
    }

    if (opened < n) {
      stack.push("(");
      backtrack(opened + 1, closed, n, result, stack);
      stack.pop();
    }

    if (closed < opened) {
      stack.push(")");
      backtrack(opened, closed + 1, n, result, stack);
      stack.pop();
    }
  }
}
