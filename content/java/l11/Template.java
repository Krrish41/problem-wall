import java.util.*;

class Template {
    // An order that respects every pair {first, later}.
    // Returns null if there is a loop.
    static int[] order(int n, int[][] pairs) {
        List<List<Integer>> followers = new ArrayList<>();
        for (int i = 0; i < n; i++) followers.add(new ArrayList<>());
        int[] missing = new int[n];
        for (int[] p : pairs) {
            followers.get(p[0]).add(p[1]);
            missing[p[1]]++;
        }
        Deque<Integer> ready = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (missing[i] == 0) ready.add(i);
        int[] out = new int[n];
        int done = 0;
        while (!ready.isEmpty()) {
            int now = ready.poll();
            out[done++] = now;
            for (int later : followers.get(now)) {
                if (--missing[later] == 0) ready.add(later);
            }
        }
        return done == n ? out : null;    // some are left: a loop
    }
}
