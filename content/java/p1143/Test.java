import java.util.*;

class Test {
    static String word(Random r, int longest) {
        StringBuilder s = new StringBuilder();
        for (int i = 1 + r.nextInt(longest); i > 0; i--) s.append((char) ('a' + r.nextInt(3)));
        return s.toString();
    }

    static Set<String> parts(String text) {
        Set<String> all = new HashSet<>();
        for (int pick = 0; pick < 1 << text.length(); pick++) {
            StringBuilder s = new StringBuilder();
            for (int i = 0; i < text.length(); i++) if ((pick >> i & 1) == 1) s.append(text.charAt(i));
            all.add(s.toString());
        }
        return all;
    }

    public static void main(String[] args) {
        Check.same(new Solution().longestCommonSubsequence("hotel", "model"), 3, "hotel and model");
        Random r = new Random(1143);
        for (int t = 0; t < 1500; t++) {
            String a = word(r, 8), b = word(r, 8);
            Set<String> both = parts(a);
            both.retainAll(parts(b));
            int want = 0;
            for (String s : both) want = Math.max(want, s.length());
            Check.same(new Solution().longestCommonSubsequence(a, b), want, a + " and " + b);
        }
    }
}
