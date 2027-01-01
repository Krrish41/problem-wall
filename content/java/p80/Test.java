import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(80);
        for (int t = 0; t < 5000; t++) {
            int[] a = r.ints(1 + r.nextInt(14), 0, 6).sorted().toArray();
            Map<Integer, Integer> count = new HashMap<>();
            List<Integer> keep = new ArrayList<>();
            for (int x : a) if (count.merge(x, 1, Integer::sum) <= 2) keep.add(x);
            String what = Arrays.toString(a);
            int size = new Solution().removeDuplicates(a);
            Check.same(Arrays.copyOf(a, size), keep.stream().mapToInt(x -> x).toArray(), what);
        }
    }
}
