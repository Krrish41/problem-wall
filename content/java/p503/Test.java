import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(503);
        for (int t = 0; t < 5000; t++) {
            int[] a = r.ints(1 + r.nextInt(10), -5, 6).toArray();
            int n = a.length;
            int[] want = new int[n];
            for (int i = 0; i < n; i++) {
                want[i] = -1;
                for (int step = 1; step < n; step++) {
                    if (a[(i + step) % n] <= a[i]) continue;
                    want[i] = a[(i + step) % n];
                    break;
                }
            }
            Check.same(new Solution().nextGreaterElements(a), want, Arrays.toString(a));
        }
    }
}
