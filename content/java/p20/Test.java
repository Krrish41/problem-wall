import java.util.*;

class Test {
    // The slow way: strike out neighbouring pairs until nothing changes.
    static boolean slow(String s) {
        String before;
        do {
            before = s;
            s = s.replace("()", "").replace("[]", "").replace("{}", "");
        } while (!s.equals(before));
        return s.isEmpty();
    }

    public static void main(String[] args) {
        Random r = new Random(20);
        int yes = 0;
        for (int t = 0; t < 20000; t++) {
            StringBuilder s = new StringBuilder();
            int length = 1 + r.nextInt(8);
            for (int i = 0; i < length; i++) s.append("()[]{}".charAt(r.nextInt(t % 2 == 0 ? 6 : 2)));
            String text = s.toString();
            boolean want = slow(text);
            if (want) yes++;
            Check.same(new Solution().isValid(text), want, text);
        }
        Check.same(yes > 100, true, "enough texts that are right");
    }
}
