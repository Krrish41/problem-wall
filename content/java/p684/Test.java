import java.util.*;

class Test {
    // Is everything connected without the edge number "out"?
    static boolean tree(int[][] edges, int out) {
        int n = edges.length;
        boolean[] seen = new boolean[n + 1];
        seen[1] = true;
        for (int round = 0; round < n; round++) {
            for (int i = 0; i < n; i++) {
                if (i != out && (seen[edges[i][0]] || seen[edges[i][1]])) seen[edges[i][0]] = seen[edges[i][1]] = true;
            }
        }
        for (int i = 1; i <= n; i++) if (!seen[i]) return false;
        return true;
    }

    public static void main(String[] args) {
        Random r = new Random(684);
        for (int t = 0; t < 4000; t++) {
            int n = 3 + r.nextInt(8);
            List<int[]> list = new ArrayList<>();
            Set<Integer> used = new HashSet<>();
            for (int i = 2; i <= n; i++) {
                int p = 1 + r.nextInt(i - 1);
                list.add(new int[] {p, i});
                used.add(p * 100 + i);
            }
            while (list.size() < n) {
                int b = 2 + r.nextInt(n - 1), a = 1 + r.nextInt(b - 1);
                if (used.add(a * 100 + b)) list.add(new int[] {a, b});
            }
            Collections.shuffle(list, r);
            int[][] edges = list.toArray(new int[0][]);
            int[] want = null;
            for (int i = 0; i < n; i++) if (tree(edges, i)) want = edges[i];
            Check.same(new Solution().findRedundantConnection(edges), want, Arrays.deepToString(edges));
        }
    }
}
