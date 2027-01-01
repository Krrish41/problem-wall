import java.util.*;

class Test {
    static Random r = new Random(150);
    static List<String> tokens;

    // Writes a random expression into tokens and returns its value.
    static int expression(int depth) {
        if (depth == 0 || r.nextInt(4) == 0) {
            int x = r.nextInt(41) - 20;
            tokens.add(Integer.toString(x));
            return x;
        }
        int left = expression(depth - 1);
        int from = tokens.size();
        int right = expression(depth - 1);
        int kind = r.nextInt(4);
        if (kind == 3 && right == 0) {
            while (tokens.size() > from) tokens.removeLast();   // never divide by 0
            tokens.add("3");
            right = 3;
        }
        tokens.add("+-*/".substring(kind, kind + 1));
        return kind == 0 ? left + right : kind == 1 ? left - right : kind == 2 ? left * right : left / right;
    }

    public static void main(String[] args) {
        for (int t = 0; t < 5000; t++) {
            tokens = new ArrayList<>();
            int want = expression(3);
            Check.same(new Solution().evalRPN(tokens.toArray(new String[0])), want, tokens.toString());
        }
    }
}
