import java.util.*;

class Test {
    public static void main(String[] args) {
        int[][] cables = {{0, 3}, {1, 4}, {3, 4}, {0, 1}, {2, 5}, {4, 2}};
        Check.same(Example.allConnected(6, cables), 6, "the example");
        Random r = new Random(21);
        for (int t = 0; t < 3000; t++) {
            int n = 2 + r.nextInt(8);
            int[] group = new int[n];                   // the slow way: everyone has a group number
            for (int i = 0; i < n; i++) group[i] = i;
            Template fast = new Template(n);
            int[][] all = new int[14][];
            int want = -1;
            for (int k = 0; k < all.length; k++) {
                int a = r.nextInt(n), b = r.nextInt(n);
                all[k] = new int[] {a, b};
                int from = group[a], to = group[b];
                Check.same(fast.join(a, b), from != to, "join " + a + " and " + b);
                for (int i = 0; i < n; i++) if (group[i] == from) group[i] = to;
                int groups = (int) Arrays.stream(group).distinct().count();
                Check.same(fast.groups, groups, "number of groups");
                for (int i = 0; i < n; i++) {
                    for (int j = 0; j < n; j++) Check.same(fast.find(i) == fast.find(j), group[i] == group[j], i + " and " + j);
                }
                if (groups == 1 && want < 0) want = k + 1;
            }
            Check.same(Example.allConnected(n, all), want, "cables " + Arrays.deepToString(all));
        }
    }
}
