import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(new Solution().maxProfit(new int[] {6, 3, 7, 5, 9, 2, 4}), 6, "the example");
        Random r = new Random(121);
        for (int t = 0; t < 5000; t++) {
            int[] a = new int[1 + r.nextInt(10)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(15);
            int want = 0;
            for (int i = 0; i < a.length; i++) for (int j = i + 1; j < a.length; j++) want = Math.max(want, a[j] - a[i]);
            Check.same(new Solution().maxProfit(a), want, Arrays.toString(a));
        }
    }
}
