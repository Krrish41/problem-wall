import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(424);
        for (int t = 0; t < 4000; t++) {
            StringBuilder b = new StringBuilder();
            for (int n = 1 + r.nextInt(12); n > 0; n--) b.append((char) ('A' + r.nextInt(3)));
            String s = b.toString();
            int k = r.nextInt(4), want = 0;
            for (int i = 0; i < s.length(); i++) {
                int[] c = new int[26];
                for (int j = i, most = 0; j < s.length(); j++) {
                    most = Math.max(most, ++c[s.charAt(j) - 'A']);
                    if (j - i + 1 - most <= k) want = Math.max(want, j - i + 1);
                }
            }
            Check.same(new Solution().characterReplacement(s, k), want, s + " k " + k);
        }
    }
}
