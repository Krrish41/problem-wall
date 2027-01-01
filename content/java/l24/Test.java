import java.util.*;

class Test {
    static String word(Random r, int longest) {
        StringBuilder s = new StringBuilder();
        for (int i = r.nextInt(longest + 1); i > 0; i--) s.append((char) ('a' + r.nextInt(3)));
        return s.toString();
    }

    static boolean inside(String s, String t) {
        int next = 0;
        for (char c : t.toCharArray()) if (next < s.length() && s.charAt(next) == c) next++;
        return next == s.length();
    }

    public static void main(String[] args) {
        Check.same(Example.commonStretch("stone", "tones"), 4, "stone and tones");
        Random r = new Random(24);
        for (int t = 0; t < 4000; t++) {
            String a = word(r, 8), b = word(r, 8);
            int stretch = 0;
            for (int i = 0; i < a.length(); i++) {
                for (int j = i + 1; j <= a.length(); j++) if (b.contains(a.substring(i, j))) stretch = Math.max(stretch, j - i);
            }
            Check.same(Example.commonStretch(a, b), stretch, "stretch of " + a + " and " + b);
            int shared = 0;
            for (int pick = 0; pick < 1 << a.length(); pick++) {
                StringBuilder s = new StringBuilder();
                for (int i = 0; i < a.length(); i++) if ((pick >> i & 1) == 1) s.append(a.charAt(i));
                if (inside(s.toString(), b)) shared = Math.max(shared, s.length());
            }
            Check.same(Template.shortestWithBoth(a, b), a.length() + b.length() - shared, "both of " + a + " and " + b);
        }
    }
}
