import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(88);
        for (int t = 0; t < 5000; t++) {
            int m = r.nextInt(7), n = r.nextInt(7);
            int[] first = r.ints(m, -10, 10).sorted().toArray();
            int[] second = r.ints(n, -10, 10).sorted().toArray();
            int[] all = Arrays.copyOf(first, m + n), want = Arrays.copyOf(first, m + n);
            System.arraycopy(second, 0, want, m, n);
            Arrays.sort(want);
            new Solution().merge(all, m, second, n);
            Check.same(all, want, Arrays.toString(first) + " and " + Arrays.toString(second));
        }
    }
}
