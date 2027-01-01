import java.util.*;

class Test {

    public static void main(String[] args) {
        int factorial = 1;
        for (int n = 1; n <= 7; n++) {
            factorial *= n;
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = i - 2;
            List<List<Integer>> got = new Solution().permute(a);
            Check.same(got.size(), factorial, "count for " + n);
            Check.same(new HashSet<>(got).size(), factorial, "no repeats for " + n);
            for (List<Integer> g : got) Check.same(new HashSet<>(g).size(), n, "every number once");
        }
    }
}
