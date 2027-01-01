import java.util.*;

class Solution {
    private List<String> all;
    private int n;

    public List<String> generateParenthesis(int n) {
        this.n = n;
        all = new ArrayList<>();
        write(new StringBuilder(), 0, 0);
        return all;
    }

    private void write(StringBuilder text, int open, int closed) {
        int length = text.length();
        if (length == 2 * n) {
            all.add(text.toString());
            return;
        }
        if (open < n) {
            write(text.append('('), open + 1, closed);
            text.setLength(length);         // take it away again
        }
        if (closed < open) {
            write(text.append(')'), open, closed + 1);
            text.setLength(length);
        }
    }
}
