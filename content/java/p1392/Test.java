import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(1392);
        for (int t = 0; t < 8000; t++) {
            StringBuilder text = new StringBuilder();
            int length = 1 + r.nextInt(12), letters = 1 + r.nextInt(3);
            for (int i = 0; i < length; i++) text.append((char) ('a' + r.nextInt(letters)));
            String s = text.toString(), want = "";
            for (int k = 1; k < length; k++) if (s.endsWith(s.substring(0, k))) want = s.substring(0, k);
            Check.same(new Solution().longestPrefix(s), want, s);
        }
    }
}
