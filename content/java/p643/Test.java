import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(643);
        for (int t = 0; t < 3000; t++) {
            int[] a = new int[1 + r.nextInt(12)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(21) - 10;
            int k = 1 + r.nextInt(a.length);
            double want = -1e9;
            for (int i = 0; i + k <= a.length; i++) want = Math.max(want, Arrays.stream(a, i, i + k).sum() / (double) k);
            Check.same(new Solution().findMaxAverage(a, k), want, Arrays.toString(a) + " k " + k);
        }
    }
}
