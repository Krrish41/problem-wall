import java.util.*;

class Test {
    public static void main(String[] args) {
        int[][] three = {{3, 8, 15}, {1, 9}, {4, 5, 12}};
        Check.same(Example.merged(three), List.of(1, 3, 4, 5, 8, 9, 12, 15), "the example");
        Random r = new Random(27);
        for (int t = 0; t < 2000; t++) {
            int[][] lists = new int[r.nextInt(6)][];
            List<Integer> all = new ArrayList<>();
            for (int i = 0; i < lists.length; i++) {
                lists[i] = r.ints(r.nextInt(6), -20, 20).sorted().toArray();
                for (int x : lists[i]) all.add(x);
            }
            Collections.sort(all);
            Check.same(Example.merged(lists), all, Arrays.deepToString(lists));

            Template halves = new Template();
            List<Integer> seen = new ArrayList<>();
            for (int i = 0; i < 20; i++) {
                int x = r.nextInt(30) - 15;
                halves.add(x);
                seen.add(x);
                Collections.sort(seen);
                Check.same(halves.middle(), seen.get((seen.size() - 1) / 2), "middle of " + seen);
            }
        }
    }
}
