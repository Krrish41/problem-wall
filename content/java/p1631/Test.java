import java.util.*;

class Test {
    // Can the goal be reached if no step is higher than the limit?
    static boolean reach(int[][] h, int r, int c, int limit, boolean[][] seen) {
        if (r == h.length - 1 && c == h[0].length - 1) return true;
        seen[r][c] = true;
        for (int[] step : new int[][] {{0, 1}, {1, 0}, {0, -1}, {-1, 0}}) {
            int y = r + step[0], x = c + step[1];
            if (y < 0 || x < 0 || y == h.length || x == h[0].length || seen[y][x]) continue;
            if (Math.abs(h[y][x] - h[r][c]) <= limit && reach(h, y, x, limit, seen)) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        Random r = new Random(1631);
        for (int t = 0; t < 3000; t++) {
            int rows = 1 + r.nextInt(5), columns = 1 + r.nextInt(5);
            int[][] h = new int[rows][columns];
            for (int[] row : h) for (int c = 0; c < columns; c++) row[c] = 1 + r.nextInt(15);
            int want = 0;
            while (!reach(h, 0, 0, want, new boolean[rows][columns])) want++;
            Check.same(new Solution().minimumEffortPath(h), want, Arrays.deepToString(h));
        }
    }
}
