import java.util.*;

class Test {
    static boolean mirrored(String s) {
        return new StringBuilder(s).reverse().toString().equals(s);
    }

    public static void main(String[] args) {
        Check.same(new Solution().longestPalindrome("banana"), "anana", "banana");
        Random r = new Random(5);
        for (int t = 0; t < 4000; t++) {
            StringBuilder text = new StringBuilder();
            for (int i = 1 + r.nextInt(12); i > 0; i--) text.append((char) ('a' + r.nextInt(3)));
            String s = text.toString();
            int want = 0;
            for (int i = 0; i < s.length(); i++) {
                for (int j = i + 1; j <= s.length(); j++) if (mirrored(s.substring(i, j))) want = Math.max(want, j - i);
            }
            String got = new Solution().longestPalindrome(s);
            Check.same(got.length(), want, "length for " + s);
            Check.same(mirrored(got) && s.contains(got), true, got + " in " + s);
        }
    }
}
