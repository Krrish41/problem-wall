import java.util.*;

class Test {
    static int cheapest(int[][] a, int r, int c) {
        if (r == a.length || c == a[0].length) return 1_000_000;
        if (r == a.length - 1 && c == a[0].length - 1) return a[r][c];
        return a[r][c] + Math.min(cheapest(a, r + 1, c), cheapest(a, r, c + 1));
    }

    public static void main(String[] args) {
        Random r = new Random(64);
        for (int t = 0; t < 3000; t++) {
            int[][] a = new int[1 + r.nextInt(6)][1 + r.nextInt(6)];
            for (int[] row : a) for (int c = 0; c < row.length; c++) row[c] = r.nextInt(10);
            Check.same(new Solution().minPathSum(a), cheapest(a, 0, 0), Arrays.deepToString(a));
        }
    }
}
