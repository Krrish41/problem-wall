import java.util.*;

class Test {
    static void check(int x) {
        String s = Integer.toString(x);
        boolean want = new StringBuilder(s).reverse().toString().equals(s);
        Check.same(new Solution().isPalindrome(x), want, s);
    }

    public static void main(String[] args) {
        for (int x = -2000; x < 200_000; x++) check(x);
        Random r = new Random(9);
        for (int t = 0; t < 20_000; t++) {
            check(r.nextInt());
            // Palindromes with nine digits are too rare to be met by chance.
            String half = Integer.toString(1000 + r.nextInt(9000));
            check(Integer.parseInt(half + r.nextInt(10) + new StringBuilder(half).reverse()));
        }
        check(Integer.MAX_VALUE);
        check(Integer.MIN_VALUE);
    }
}
