import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(402);
        for (int t = 0; t < 3000; t++) {
            StringBuilder b = new StringBuilder().append(1 + r.nextInt(9));
            for (int n = r.nextInt(9); n > 0; n--) b.append(r.nextInt(10));
            String s = b.toString();
            int k = 1 + r.nextInt(s.length());
            long want = Long.MAX_VALUE;
            for (int mask = 0; mask < 1 << s.length(); mask++) {
                if (Integer.bitCount(mask) != s.length() - k) continue;
                long v = 0;
                for (int i = 0; i < s.length(); i++) if ((mask >> i & 1) == 1) v = v * 10 + s.charAt(i) - '0';
                want = Math.min(want, v);
            }
            Check.same(new Solution().removeKdigits(s, k), Long.toString(want), s + " " + k);
        }
    }
}
