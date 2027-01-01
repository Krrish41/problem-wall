import java.util.*;

class Test {
    // All words up to five letters from a, b, c. One step changes a word into its neighbours.
    static List<String> next(String s) {
        List<String> all = new ArrayList<>();
        for (int i = 0; i <= s.length(); i++) {
            if (i < s.length()) all.add(s.substring(0, i) + s.substring(i + 1));
            for (char c = 'a'; c <= 'c'; c++) {
                if (s.length() < 5) all.add(s.substring(0, i) + c + s.substring(i));
                if (i < s.length()) all.add(s.substring(0, i) + c + s.substring(i + 1));
            }
        }
        return all;
    }

    public static void main(String[] args) {
        Check.same(new Solution().minDistance("boat", "coast"), 2, "boat to coast");
        for (String start : List.of("", "a", "abc", "cabac", "bbbbb", "acca", "cbabc", "bc")) {
            Map<String, Integer> steps = new HashMap<>(Map.of(start, 0));
            Deque<String> queue = new ArrayDeque<>(List.of(start));
            while (!queue.isEmpty()) {
                String s = queue.poll();
                for (String t : next(s)) if (steps.putIfAbsent(t, steps.get(s) + 1) == null) queue.add(t);
            }
            Check.same(steps.size(), 364, "all words are reached from " + start);
            steps.forEach((word, want) -> Check.same(new Solution().minDistance(start, word), want, start + " to " + word));
        }
    }
}
