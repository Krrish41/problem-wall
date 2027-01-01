import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(227);
        for (int t = 0; t < 5000; t++) {
            // Terms of factors: the expected value is built while the text is written.
            StringBuilder s = new StringBuilder();
            long total = 0;
            char sign = '+';
            for (int terms = 1 + r.nextInt(4); terms > 0; terms--) {
                long term = r.nextInt(30);
                s.append(term);
                for (int f = r.nextInt(3); f > 0; f--) {
                    boolean times = r.nextBoolean();
                    int x = 1 + r.nextInt(9);
                    term = times ? term * x : term / x;
                    s.append(times ? " * " : "/").append(x);
                }
                total += sign == '+' ? term : -term;
                if (terms > 1) {
                    sign = r.nextBoolean() ? '+' : '-';
                    s.append(' ').append(sign).append(' ');
                }
            }
            Check.same(new Solution().calculate(s.toString()), (int) total, s.toString());
        }
    }
}
