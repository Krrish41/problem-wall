import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(90);
        for (int t = 0; t < 1500; t++) {
            int[] a = r.ints(1 + r.nextInt(8), -2, 3).toArray();
            int[] sorted = a.clone();
            Arrays.sort(sorted);
            Set<List<Integer>> want = new HashSet<>();
            for (int set = 0; set < 1 << a.length; set++) {
                List<Integer> one = new ArrayList<>();
                for (int i = 0; i < a.length; i++) if ((set >> i & 1) == 1) one.add(sorted[i]);
                want.add(one);
            }
            List<List<Integer>> got = new Solution().subsetsWithDup(a.clone());
            Check.same(got.size(), want.size(), "how many for " + Arrays.toString(a));
            Check.same(new HashSet<>(got), want, "subsets of " + Arrays.toString(a));
        }
    }
}
