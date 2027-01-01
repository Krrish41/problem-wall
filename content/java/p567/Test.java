import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(567);
        for (int t = 0; t < 4000; t++) {
            String a = word(r, 1 + r.nextInt(4)), b = word(r, 1 + r.nextInt(10));
            boolean want = false;
            for (int i = 0; i + a.length() <= b.length(); i++) want |= sorted(b.substring(i, i + a.length())).equals(sorted(a));
            Check.same(new Solution().checkInclusion(a, b), want, a + " in " + b);
        }
    }

    static String word(Random r, int n) {
        StringBuilder s = new StringBuilder();
        for (; n > 0; n--) s.append((char) ('a' + r.nextInt(3)));
        return s.toString();
    }

    static String sorted(String s) {
        char[] c = s.toCharArray();
        Arrays.sort(c);
        return new String(c);
    }
}
