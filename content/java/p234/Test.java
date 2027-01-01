import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(234);
        for (int t = 0; t < 5000; t++) {
            int[] a = new int[1 + r.nextInt(9)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(2);
            boolean want = true;
            for (int i = 0; i < a.length; i++) want &= a[i] == a[a.length - 1 - i];
            Check.same(new Solution().isPalindrome(Check.list(a)), want, Arrays.toString(a));
        }
    }
}
