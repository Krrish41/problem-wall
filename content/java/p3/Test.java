import java.util.Random;

class Test {
    public static void main(String[] args) {
        Random r = new Random(1);
        for (String s : new String[] {"", " ", "abba", "abcabcbb", "bbbbb", "pwwkew", "dvdf"}) check(s);
        for (int t = 0; t < 3000; t++) {
            StringBuilder s = new StringBuilder();
            for (int n = r.nextInt(14); n > 0; n--) s.append("abc d1!".charAt(r.nextInt(7)));
            check(s.toString());
        }
    }

    // The slow answer: look at every part of the string.
    static void check(String s) {
        int want = 0;
        for (int i = 0; i < s.length(); i++) {
            for (int j = i + 1; j <= s.length(); j++) {
                if (s.substring(i, j).chars().distinct().count() == j - i) want = Math.max(want, j - i);
            }
        }
        Check.same(new Solution().lengthOfLongestSubstring(s), want, "\"" + s + "\"");
    }
}
