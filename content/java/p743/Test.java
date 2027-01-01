import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(743);
        int never = 0;
        for (int t = 0; t < 5000; t++) {
            int n = 1 + r.nextInt(7), k = 1 + r.nextInt(n);
            List<int[]> list = new ArrayList<>();
            for (int a = 1; a <= n; a++) {
                for (int b = 1; b <= n; b++) if (a != b && r.nextInt(3) == 0) list.add(new int[] {a, b, r.nextInt(15)});
            }
            int[][] times = list.toArray(new int[0][]);
            int[] far = new int[n + 1];
            Arrays.fill(far, 9999);
            far[k] = 0;
            for (int round = 0; round < n; round++) for (int[] e : times) far[e[1]] = Math.min(far[e[1]], far[e[0]] + e[2]);
            int want = 0;
            for (int i = 1; i <= n; i++) want = Math.max(want, far[i]);
            if (want >= 9999) want = -1;
            if (want < 0) never++;
            Check.same(new Solution().networkDelayTime(times, n, k), want, "from " + k + " of " + n + " over " + Arrays.deepToString(times));
        }
        Check.same(never > 300 && never < 4700, true, "both kinds occur");
    }
}
