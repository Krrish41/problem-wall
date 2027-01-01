import java.util.*;

class Test {
    static String word(Random r, int longest) {
        StringBuilder s = new StringBuilder();
        for (int i = r.nextInt(longest + 1); i > 0; i--) s.append((char) ('a' + r.nextInt(3)));
        return s.toString();
    }

    public static void main(String[] args) {
        Check.same(new Solution().isSubsequence("mat", "market"), true, "mat in market");
        Random r = new Random(392);
        for (int t = 0; t < 500; t++) {
            String text = word(r, 9);
            Set<String> all = new HashSet<>();
            for (int pick = 0; pick < 1 << text.length(); pick++) {
                StringBuilder s = new StringBuilder();
                for (int i = 0; i < text.length(); i++) if ((pick >> i & 1) == 1) s.append(text.charAt(i));
                all.add(s.toString());
            }
            for (int k = 0; k < 30; k++) {
                String s = word(r, 6);
                Check.same(new Solution().isSubsequence(s, text), all.contains(s), s + " in " + text);
            }
        }
    }
}
