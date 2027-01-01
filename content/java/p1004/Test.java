import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(new Solution().longestOnes(new int[] {1, 0, 1, 1, 0, 1, 0, 0, 1}, 2), 6, "the example");
        Random r = new Random(1004);
        for (int t = 0; t < 5000; t++) {
            int[] a = r.ints(1 + r.nextInt(12), 0, 2).toArray();
            int k = r.nextInt(a.length + 1), want = 0;
            for (int i = 0; i < a.length; i++) {
                int zeros = 0;
                for (int j = i; j < a.length; j++) {
                    zeros += 1 - a[j];
                    if (zeros <= k) want = Math.max(want, j - i + 1);
                }
            }
            Check.same(new Solution().longestOnes(a, k), want, Arrays.toString(a) + " k = " + k);
        }
    }
}
