import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(207);
        for (int t = 0; t < 5000; t++) {
            int n = 1 + r.nextInt(6);
            int[][] pairs = new int[r.nextInt(8)][];
            boolean[][] reach = new boolean[n][n];
            for (int i = 0; i < pairs.length; i++) {
                pairs[i] = new int[] {r.nextInt(n), r.nextInt(n)};
                reach[pairs[i][0]][pairs[i][1]] = true;
            }
            // Who reaches whom over any number of arrows. A loop is a course that reaches itself.
            for (int k = 0; k < n; k++) for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) {
                reach[i][j] |= reach[i][k] && reach[k][j];
            }
            boolean fine = true;
            for (int i = 0; i < n; i++) fine &= !reach[i][i];
            Check.same(new Solution().canFinish(n, pairs), fine, n + " courses, " + Arrays.deepToString(pairs));
        }
    }
}
