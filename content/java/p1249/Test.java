import java.util.*;

class Test {
    static boolean valid(String s) {
        int open = 0;
        for (char c : s.toCharArray()) {
            if (c == '(') open++;
            if (c == ')' && --open < 0) return false;
        }
        return open == 0;
    }

    public static void main(String[] args) {
        Random r = new Random(1249);
        for (int t = 0; t < 2000; t++) {
            StringBuilder b = new StringBuilder();
            for (int n = 1 + r.nextInt(9); n > 0; n--) b.append("(())ab".charAt(r.nextInt(6)));
            String s = b.toString();
            // Every text that is left when some brackets are removed; the longest valid ones count.
            Set<String> best = new HashSet<>();
            int longest = -1;
            for (int drop = 0; drop < 1 << s.length(); drop++) {
                StringBuilder left = new StringBuilder();
                boolean letters = true;
                for (int i = 0; i < s.length(); i++) {
                    if ((drop >> i & 1) == 0) left.append(s.charAt(i));
                    else if (Character.isLetter(s.charAt(i))) letters = false;
                }
                if (!letters || left.length() < longest || !valid(left.toString())) continue;
                if (left.length() > longest) best.clear();
                longest = left.length();
                best.add(left.toString());
            }
            String got = new Solution().minRemoveToMakeValid(s);
            Check.same(best.contains(got), true, s + " gave " + got + ", right are " + best);
        }
    }
}
