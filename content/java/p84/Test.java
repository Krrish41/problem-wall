import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(84);
        for (int t = 0; t < 5000; t++) {
            int[] a = r.ints(1 + r.nextInt(11), 0, 7).toArray();
            int want = 0;
            for (int i = 0; i < a.length; i++) {
                for (int j = i, low = a[i]; j < a.length; j++) {
                    low = Math.min(low, a[j]);
                    want = Math.max(want, low * (j - i + 1));
                }
            }
            Check.same(new Solution().largestRectangleArea(a), want, Arrays.toString(a));
        }
    }
}
