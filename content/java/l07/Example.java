import java.util.*;

class Example {
    static List<String> brackets(int pairs) {
        List<String> out = new ArrayList<>();
        walk(new StringBuilder(), 0, 0, pairs, out);
        return out;
    }

    static void walk(StringBuilder s, int open, int close,
                     int pairs, List<String> out) {
        if (s.length() == 2 * pairs) {
            out.add(s.toString());
            return;
        }
        if (open < pairs) {
            walk(s.append('('), open + 1, close, pairs, out);
            s.deleteCharAt(s.length() - 1);
        }
        if (close < open) {
            walk(s.append(')'), open, close + 1, pairs, out);
            s.deleteCharAt(s.length() - 1);
        }
    }
}
