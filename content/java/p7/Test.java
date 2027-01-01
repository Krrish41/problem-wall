import java.util.*;

class Test {
    static void check(int x) {
        String digits = Long.toString(Math.abs((long) x));
        long want = Long.parseLong(new StringBuilder(digits).reverse().toString());
        if (x < 0) want = -want;
        if (want != (int) want) want = 0;
        Check.same(new Solution().reverse(x), (int) want, Integer.toString(x));
    }

    public static void main(String[] args) {
        for (int x = -3000; x <= 3000; x++) check(x);
        Random r = new Random(7);
        for (int t = 0; t < 100_000; t++) check(r.nextInt());
        // Around the two limits of an int.
        for (int first = 1; first <= 2; first++) {
            for (int d = 0; d < 100; d++) {
                check(first * 1_000_000_000 + d / 10 * 100_000_000 % 200_000_000 + 46_384_741 + d % 10);
            }
        }
        for (int x : new int[] {1463847412, -1463847412, -2147483412, 2147483412, 1563847412}) check(x);
        check(Integer.MAX_VALUE);
        check(Integer.MIN_VALUE);
    }
}
