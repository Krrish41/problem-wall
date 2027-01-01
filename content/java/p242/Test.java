import java.util.*;

class Test {
    static String word(Random r, int length) {
        StringBuilder s = new StringBuilder();
        for (int i = 0; i < length; i++) s.append("abcz".charAt(r.nextInt(4)));
        return s.toString();
    }

    static String sorted(String s) {
        char[] letters = s.toCharArray();
        Arrays.sort(letters);
        return new String(letters);
    }

    public static void main(String[] args) {
        Random r = new Random(242);
        int yes = 0;
        for (int t = 0; t < 5000; t++) {
            String a = word(r, 1 + r.nextInt(5)), b = word(r, 1 + r.nextInt(5));
            boolean want = sorted(a).equals(sorted(b));
            if (want) yes++;
            Check.same(new Solution().isAnagram(a, b), want, a + " and " + b);
        }
        Check.same(yes > 100, true, "enough pairs that fit");
    }
}
