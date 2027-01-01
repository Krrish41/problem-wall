import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(1091);
        int none = 0;
        for (int t = 0; t < 4000; t++) {
            int n = 1 + r.nextInt(5), many = 2 + r.nextInt(4);
            int[][] grid = new int[n][n], far = new int[n][n];
            for (int y = 0; y < n; y++) {
                for (int x = 0; x < n; x++) {
                    grid[y][x] = r.nextInt(many) == 0 ? 1 : 0;
                    far[y][x] = 999;
                }
            }
            if (grid[0][0] == 0) far[0][0] = 1;
            // Improve all distances again and again until nothing changes.
            for (boolean changed = true; changed; ) {
                changed = false;
                for (int a = 0; a < n * n; a++) {
                    for (int b = 0; b < n * n; b++) {
                        int y = a / n, x = a % n, v = b / n, u = b % n;
                        if (grid[y][x] == 1 || grid[v][u] == 1 || Math.abs(y - v) > 1 || Math.abs(x - u) > 1) continue;
                        if (far[y][x] + 1 < far[v][u]) {
                            far[v][u] = far[y][x] + 1;
                            changed = true;
                        }
                    }
                }
            }
            int want = far[n - 1][n - 1] == 999 ? -1 : far[n - 1][n - 1];
            if (want < 0) none++;
            String what = Arrays.deepToString(grid);
            Check.same(new Solution().shortestPathBinaryMatrix(grid), want, what);
        }
        Check.same(none > 200 && none < 3800, true, "both kinds occur");
    }
}
