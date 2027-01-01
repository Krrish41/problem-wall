import java.util.*;

class Test {
    static boolean sameLetters(String a, String b) {
        for (char c = 'a'; c <= 'z'; c++) {
            char letter = c;
            if (a.chars().filter(x -> x == letter).count() != b.chars().filter(x -> x == letter).count()) return false;
        }
        return true;
    }

    // The groups without any order.
    static Map<List<String>, Integer> bag(List<List<String>> groups) {
        Map<List<String>, Integer> bag = new HashMap<>();
        for (List<String> group : groups) {
            List<String> sorted = new ArrayList<>(group);
            Collections.sort(sorted);
            bag.merge(sorted, 1, Integer::sum);
        }
        return bag;
    }

    public static void main(String[] args) {
        Random r = new Random(49);
        for (int t = 0; t < 1500; t++) {
            String[] words = new String[1 + r.nextInt(9)];
            for (int i = 0; i < words.length; i++) {
                StringBuilder s = new StringBuilder();
                int length = r.nextInt(4);
                for (int k = 0; k < length; k++) s.append("abz".charAt(r.nextInt(3)));
                words[i] = s.toString();
            }
            List<List<String>> want = new ArrayList<>();
            for (String word : words) {
                List<String> mine = null;
                for (List<String> group : want) if (sameLetters(group.get(0), word)) mine = group;
                if (mine == null) want.add(mine = new ArrayList<>());
                mine.add(word);
            }
            Check.same(bag(new Solution().groupAnagrams(words)), bag(want), Arrays.toString(words));
        }
    }
}
