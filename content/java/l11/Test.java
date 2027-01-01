import java.util.*;

class Test {
    public static void main(String[] args) {
        int[][] courses = {{0, 2}, {1, 2}, {1, 3}, {2, 4}, {3, 5}, {4, 5}};
        Check.same(Example.terms(6, courses), 4, "the example");
        Random r = new Random(11);
        for (int t = 0; t < 4000; t++) {
            int n = 1 + r.nextInt(6);
            Set<List<Integer>> chosen = new LinkedHashSet<>();
            for (int i = r.nextInt(8); i > 0; i--) chosen.add(List.of(r.nextInt(n), r.nextInt(n)));
            int[][] pairs = chosen.stream().map(p -> new int[] {p.get(0), p.get(1)}).toArray(int[][]::new);
            // The longest chain that ends in each course. A chain of more than n courses means a loop.
            int[] chain = new int[n];
            Arrays.fill(chain, 1);
            for (int round = 0; round <= n; round++) {
                for (int[] p : pairs) chain[p[1]] = Math.max(chain[p[1]], chain[p[0]] + 1);
            }
            int longest = Arrays.stream(chain).max().getAsInt();
            Check.same(Example.terms(n, pairs), longest > n ? -1 : longest, "terms for " + Arrays.deepToString(pairs));
            int[] order = Template.order(n, pairs);
            Check.same(order == null, longest > n, "a loop in " + Arrays.deepToString(pairs));
            if (order == null) continue;
            int[] place = new int[n];
            Arrays.fill(place, -1);
            for (int i = 0; i < n; i++) place[order[i]] = i;
            for (int p : place) Check.same(p >= 0, true, "every course once");
            for (int[] p : pairs) Check.same(place[p[0]] < place[p[1]], true, "the order of a pair");
        }
    }
}
