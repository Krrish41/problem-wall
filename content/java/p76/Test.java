import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(76);
        for (int t = 0; t < 3000; t++) {
            String s = word(r, 1 + r.nextInt(10)), need = word(r, 1 + r.nextInt(4));
            String want = "";
            for (int len = 1; len <= s.length() && want.isEmpty(); len++) {
                for (int i = 0; i + len <= s.length() && want.isEmpty(); i++) {
                    String part = s.substring(i, i + len);
                    if (holds(part, need)) want = part;
                }
            }
            Check.same(new Solution().minWindow(s, need), want, s + " " + need);
        }
    }

    static String word(Random r, int n) {
        StringBuilder s = new StringBuilder();
        for (; n > 0; n--) s.append("aAbc".charAt(r.nextInt(4)));
        return s.toString();
    }

    static boolean holds(String part, String need) {
        StringBuilder rest = new StringBuilder(part);
        for (char c : need.toCharArray()) {
            int at = rest.indexOf(String.valueOf(c));
            if (at < 0) return false;
            rest.deleteCharAt(at);
        }
        return true;
    }
}
