import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(295);
        for (int t = 0; t < 1000; t++) {
            MedianFinder finder = new MedianFinder();
            List<Integer> all = new ArrayList<>();
            for (int k = 1; k <= 30; k++) {
                int x = r.nextInt(40) - 20;
                finder.addNum(x);
                all.add(x);
                Collections.sort(all);
                double want = (all.get((k - 1) / 2) + all.get(k / 2)) / 2.0;
                Check.same(finder.findMedian(), want, "median of " + all);
            }
        }
    }
}
