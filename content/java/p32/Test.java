import java.util.*;

class Test {
    static boolean valid(String s) {
        int open = 0;
        for (char c : s.toCharArray()) {
            open += c == '(' ? 1 : -1;
            if (open < 0) return false;
        }
        return open == 0;
    }

    public static void main(String[] args) {
        // Every text of brackets with up to 12 signs.
        for (int length = 0; length <= 12; length++) {
            for (int bits = 0; bits < 1 << length; bits++) {
                StringBuilder text = new StringBuilder();
                for (int i = 0; i < length; i++) text.append((bits >> i & 1) == 0 ? '(' : ')');
                String s = text.toString();
                int want = 0;
                for (int i = 0; i < length; i++) {
                    for (int j = i + 2; j <= length; j += 2) if (j - i > want && valid(s.substring(i, j))) want = j - i;
                }
                Check.same(new Solution().longestValidParentheses(s), want, s);
            }
        }
    }
}
