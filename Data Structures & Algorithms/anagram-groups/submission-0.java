class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();

    for (String s : strs) {
      StringBuilder builder = new StringBuilder();
      int[] count = new int[26];

      for (char ch : s.toCharArray()) {
        count[ch - 'a']++;
      }

      for (int i = 0; i < 26; i++) {
        if (count[i] != 0) {
          builder.append((char) ('a' + i)).append(count[i]);
        }
      }

      String key = builder.toString();

      map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }

    return new ArrayList<>(map.values());
  }
}
