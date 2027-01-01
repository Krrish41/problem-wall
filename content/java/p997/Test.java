import java.util.*;

class Test {
    public static void main(String[] args) {
        // Every possible set of pairs for up to 4 people.
        for (int n = 1; n <= 4; n++) {
            List<int[]> all = new ArrayList<>();
            for (int a = 1; a <= n; a++) for (int b = 1; b <= n; b++) if (a != b) all.add(new int[] {a, b});
            for (int set = 0; set < 1 << all.size(); set++) {
                boolean[][] trusts = new boolean[n + 1][n + 1];
                List<int[]> pairs = new ArrayList<>();
                for (int i = 0; i < all.size(); i++) {
                    if ((set >> i & 1) == 0) continue;
                    pairs.add(all.get(i));
                    trusts[all.get(i)[0]][all.get(i)[1]] = true;
                }
                int want = -1;
                for (int p = 1; p <= n; p++) {
                    boolean judge = true;
                    for (int q = 1; q <= n; q++) if (q != p && (!trusts[q][p] || trusts[p][q])) judge = false;
                    if (judge) want = p;
                }
                Check.same(new Solution().findJudge(n, pairs.toArray(new int[0][])), want, n + " people, set " + set);
            }
        }
    }
}
