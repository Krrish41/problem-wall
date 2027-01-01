import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(215);
        for (int t = 0; t < 3000; t++) {
            int[] a = r.ints(1 + r.nextInt(12), -10, 10).toArray();
            int k = 1 + r.nextInt(a.length);
            int[] sorted = a.clone();
            Arrays.sort(sorted);
            Check.same(new Solution().findKthLargest(a, k), sorted[a.length - k], Arrays.toString(a) + " " + k);
        }
    }
}
