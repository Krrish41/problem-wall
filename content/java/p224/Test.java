import java.util.*;

class Test {
    static Random r = new Random(224);
    static StringBuilder text;

    static void space() {
        if (r.nextInt(3) == 0) text.append(' ');
    }

    // Writes a random expression into text and returns its value.
    static int expression(int depth) {
        int value = 0;
        int parts = 1 + r.nextInt(4);
        for (int i = 0; i < parts; i++) {
            int sign = 1;
            if (i > 0 || r.nextInt(4) == 0) {
                sign = i > 0 && r.nextBoolean() ? 1 : -1;
                text.append(sign == 1 ? '+' : '-');
                space();
            }
            if (depth > 0 && r.nextInt(3) == 0) {
                text.append('(');
                value += sign * expression(depth - 1);
                text.append(')');
            } else {
                int n = r.nextInt(r.nextBoolean() ? 10 : 2000);
                text.append(n);
                value += sign * n;
            }
            space();
        }
        return value;
    }

    public static void main(String[] args) {
        for (int t = 0; t < 5000; t++) {
            text = new StringBuilder();
            int want = expression(3);
            Check.same(new Solution().calculate(text.toString()), want, text.toString());
        }
    }
}
