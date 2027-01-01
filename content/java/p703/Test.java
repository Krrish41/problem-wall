import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(703);
        for (int t = 0; t < 2000; t++) {
            int k = 1 + r.nextInt(5);
            int[] start = r.ints(k - 1 + r.nextInt(5), -20, 20).toArray();
            KthLargest kth = new KthLargest(k, start);
            List<Integer> all = new ArrayList<>();
            for (int x : start) all.add(x);
            for (int i = 0; i < 8; i++) {
                int v = r.nextInt(40) - 20;
                all.add(v);
                if (all.size() < k) {
                    kth.add(v);
                    continue;
                }
                List<Integer> sorted = new ArrayList<>(all);
                sorted.sort(Collections.reverseOrder());
                Check.same(kth.add(v), sorted.get(k - 1), "k " + k + " of " + all);
            }
        }
    }
}
