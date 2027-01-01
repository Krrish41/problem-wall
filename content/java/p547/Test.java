import java.util.*;

class Test {
    static void visit(int[][] table, int city, boolean[] seen) {
        if (seen[city]) return;
        seen[city] = true;
        for (int next = 0; next < table.length; next++) if (table[city][next] == 1) visit(table, next, seen);
    }

    public static void main(String[] args) {
        Random r = new Random(547);
        for (int t = 0; t < 4000; t++) {
            int n = 1 + r.nextInt(9), many = 2 + r.nextInt(6);
            int[][] table = new int[n][n];
            for (int i = 0; i < n; i++) {
                table[i][i] = 1;
                for (int j = 0; j < i; j++) table[i][j] = table[j][i] = r.nextInt(many) == 0 ? 1 : 0;
            }
            boolean[] seen = new boolean[n];
            int want = 0;
            for (int i = 0; i < n; i++) {
                if (!seen[i]) want++;
                visit(table, i, seen);
            }
            Check.same(new Solution().findCircleNum(table), want, Arrays.deepToString(table));
        }
    }
}
