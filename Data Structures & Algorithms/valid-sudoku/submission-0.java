class Solution {
    public boolean isValidSudoku(char[][] board) {
    int SIZE = 9;
    Map<Integer, Set<Integer>> rows = new HashMap<>();
    Map<Integer, Set<Integer>> cols = new HashMap<>();
    Map<Integer, Set<Integer>> squares = new HashMap<>();

    for (int i = 0; i < SIZE; i++) {
      for (int j = 0; j < SIZE; j++) {
        int cell = board[i][j];
        int SK = (i / 3) * 3 + j / 3;

        if (board[i][j] == '.') {
          continue;
        }


        if (rows.getOrDefault(i, new HashSet<>()).contains(cell) ||
            cols.getOrDefault(j, new HashSet<>()).contains(cell) ||
            squares.getOrDefault(SK, new HashSet<>()).contains(cell)
        ) {
          return false;
        }

        rows.computeIfAbsent(i, k -> new HashSet<>()).add(cell);
        cols.computeIfAbsent(j, k -> new HashSet<>()).add(cell);
        squares.computeIfAbsent(SK, k -> new HashSet<>()).add(cell);
      }
    }

    return true;
  }
}
