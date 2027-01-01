import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(287);
        for (int t = 0; t < 5000; t++) {
            int n = 1 + r.nextInt(10), twice = 1 + r.nextInt(n);
            // Some values once, the chosen one two or more times.
            List<Integer> all = new ArrayList<>();
            for (int v = 1; v <= n; v++) all.add(v);
            Collections.shuffle(all, r);
            all.remove(Integer.valueOf(twice));
            List<Integer> pick = new ArrayList<>(all.subList(0, r.nextInt(all.size() + 1)));
            while (pick.size() < n + 1) pick.add(twice);
            Collections.shuffle(pick, r);
            int[] a = pick.stream().mapToInt(Integer::intValue).toArray();
            Check.same(new Solution().findDuplicate(a), twice, Arrays.toString(a));
        }
    }
}
