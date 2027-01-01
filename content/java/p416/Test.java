import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(new Solution().canPartition(new int[] {4, 2, 3, 6, 1}), true, "the example");
        Check.same(new Solution().canPartition(new int[] {5, 5, 4, 3, 3}), true, "where the greedy way fails");
        Random r = new Random(416);
        for (int t = 0; t < 4000; t++) {
            int[] a = new int[1 + r.nextInt(8)];
            int total = 0;
            for (int i = 0; i < a.length; i++) total += a[i] = 1 + r.nextInt(12);
            boolean want = false;
            for (int pick = 0; pick < 1 << a.length; pick++) {
                int sum = 0;
                for (int i = 0; i < a.length; i++) if ((pick >> i & 1) == 1) sum += a[i];
                want |= 2 * sum == total;
            }
            Check.same(new Solution().canPartition(a), want, Arrays.toString(a));
        }
    }
}
