import java.util.*;

class Test {
    public static void main(String[] args) {
        for (int n = 1; n <= 8; n++) {
            Set<String> want = new HashSet<>();
            for (int bits = 0; bits < 1 << 2 * n; bits++) {
                StringBuilder s = new StringBuilder();
                int open = 0;
                for (int i = 0; i < 2 * n && open >= 0; i++) {
                    boolean closes = (bits >> i & 1) == 1;
                    s.append(closes ? ')' : '(');
                    open += closes ? -1 : 1;
                }
                if (open == 0) want.add(s.toString());
            }
            List<String> got = new Solution().generateParenthesis(n);
            Check.same(got.size(), want.size(), "how many for " + n);
            Check.same(new HashSet<>(got), want, "texts for " + n);
        }
    }
}
