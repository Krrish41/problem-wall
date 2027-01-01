import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(347);
        for (int t = 0; t < 3000; t++) {
            int[] a = r.ints(1 + r.nextInt(14), 0, 5).toArray();
            int[] count = new int[5];
            for (int x : a) count[x]++;
            int k = 1 + r.nextInt((int) Arrays.stream(a).distinct().count());
            int[] got = new Solution().topKFrequent(a, k);
            Check.same(Arrays.stream(got).distinct().count(), (long) k, "k different values");
            int weakest = Arrays.stream(got).map(v -> count[v]).min().getAsInt();
            for (int v = 0; v < 5; v++) {
                int x = v;
                if (count[v] > weakest) Check.same(Arrays.stream(got).anyMatch(g -> g == x), true, "missing " + v);
            }
        }
    }
}
