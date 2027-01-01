import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(713);
        for (int t = 0; t < 6000; t++) {
            int top = r.nextInt(5) == 0 ? 1000 : 9;
            int[] a = r.ints(1 + r.nextInt(10), 1, top + 1).toArray();
            int k = r.nextInt(top == 9 ? 120 : 1_000_001), want = 0;
            for (int i = 0; i < a.length; i++) {
                double product = 1;
                for (int j = i; j < a.length; j++) {
                    product *= a[j];
                    if (product < k) want++;
                }
            }
            Check.same(new Solution().numSubarrayProductLessThanK(a, k), want, Arrays.toString(a) + " with " + k);
        }
    }
}
