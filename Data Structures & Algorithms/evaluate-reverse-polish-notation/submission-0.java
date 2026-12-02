class Solution {
    public int evalRPN(String[] tokens) {
    Stack<Integer> stack = new Stack<>();
    Set<String> operators = new HashSet<>();

    operators.add("+");
    operators.add("-");
    operators.add("/");
    operators.add("*");

    for (String token : tokens) {
      if (operators.contains(token)) {
        int R = stack.pop();
        int L = stack.pop();

        int result = switch (token) {
          case "+" -> R + L;
          case "-" -> L - R;
          case "*" -> R * L;
          case "/" -> L / R;
          default -> 0;
        };

        stack.push(result);
      } else {
        stack.push(Integer.parseInt(token));
      }
    }

    return stack.pop();
  }
}
