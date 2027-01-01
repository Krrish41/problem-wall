import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(1971);
        for (int t = 0; t < 4000; t++) {
            int n = 1 + r.nextInt(9), m = n < 2 ? 0 : r.nextInt(n + 2);
            int[][] edges = new int[m][];
            boolean[][] way = new boolean[n][n];
            for (int i = 0; i < n; i++) way[i][i] = true;
            for (int i = 0; i < m; i++) {
                int a = r.nextInt(n), b = (a + 1 + r.nextInt(n - 1)) % n;
                edges[i] = new int[] {a, b};
                way[a][b] = way[b][a] = true;
            }
            for (int k = 0; k < n; k++) {
                for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) way[i][j] |= way[i][k] && way[k][j];
            }
            int from = r.nextInt(n), to = r.nextInt(n);
            Check.same(new Solution().validPath(n, edges, from, to), way[from][to], from + " to " + to + " in " + Arrays.deepToString(edges));
        }
    }
}
