import java.util.*;

class Test {

    public static void main(String[] args) {
        for (int n = 1; n <= 10; n++) {
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = 3 * i - 7;
            List<List<Integer>> got = new Solution().subsets(a);
            Check.same(got.size(), 1 << n, "count for " + n);
            Check.same(new HashSet<>(got).size(), 1 << n, "no repeats for " + n);
        }
    }
}
