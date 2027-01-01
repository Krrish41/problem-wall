import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(210);
        for (int t = 0; t < 5000; t++) {
            int n = 1 + r.nextInt(6);
            int[][] pairs = new int[r.nextInt(8)][];
            boolean[][] reach = new boolean[n][n];
            for (int i = 0; i < pairs.length; i++) {
                pairs[i] = new int[] {r.nextInt(n), r.nextInt(n)};
                reach[pairs[i][0]][pairs[i][1]] = true;
            }
            for (int k = 0; k < n; k++) for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) {
                reach[i][j] |= reach[i][k] && reach[k][j];
            }
            boolean loop = false;
            for (int i = 0; i < n; i++) loop |= reach[i][i];
            String what = n + " courses, " + Arrays.deepToString(pairs);
            int[] order = new Solution().findOrder(n, pairs);
            Check.same(order.length, loop ? 0 : n, "length for " + what);
            if (loop) continue;
            int[] place = new int[n];
            Arrays.fill(place, -1);
            for (int i = 0; i < n; i++) place[order[i]] = i;
            for (int p : place) Check.same(p >= 0, true, "every course once, " + what);
            for (int[] p : pairs) Check.same(place[p[1]] < place[p[0]], true, "the needed course first, " + what);
        }
    }
}
