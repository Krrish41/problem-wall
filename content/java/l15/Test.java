import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(Example.pairs(new int[] {4, 2, 6, 4, 8, 7}), 4L, "the example");
        Random r = new Random(15);
        for (int t = 0; t < 4000; t++) {
            int[] a = r.ints(1 + r.nextInt(12), 0, 9).toArray();
            long want = 0;
            Map<Integer, Integer> count = new HashMap<>(), first = new HashMap<>();
            Map<Integer, List<Integer>> places = new HashMap<>();
            for (int i = 0; i < a.length; i++) {
                List<Integer> same = new ArrayList<>();
                for (int j = 0; j < a.length; j++) {
                    if (a[j] == a[i]) same.add(j);
                    if (j > i && a[j] - a[i] == j - i) want++;
                }
                places.put(a[i], same);
                count.put(a[i], same.size());
                first.put(a[i], same.get(0));
            }
            String what = Arrays.toString(a);
            Check.same(Example.pairs(a), want, "pairs of " + what);
            Check.same(Template.count(a), count, "counts of " + what);
            Check.same(Template.first(a), first, "first places of " + what);
            Check.same(Template.places(a), places, "places of " + what);
        }
    }
}
