import java.util.*;

class Example {
    // Terms until all courses are done, or -1 if that never happens.
    static int terms(int n, int[][] pairs) {
        List<List<Integer>> followers = new ArrayList<>();
        for (int i = 0; i < n; i++) followers.add(new ArrayList<>());
        int[] missing = new int[n];
        for (int[] p : pairs) {
            followers.get(p[0]).add(p[1]);
            missing[p[1]]++;
        }
        Deque<Integer> ready = new ArrayDeque<>();
        for (int i = 0; i < n; i++) if (missing[i] == 0) ready.add(i);
        int terms = 0, done = 0;
        while (!ready.isEmpty()) {
            terms++;
            for (int left = ready.size(); left > 0; left--) {    // one term
                done++;
                for (int later : followers.get(ready.poll())) {
                    if (--missing[later] == 0) ready.add(later);
                }
            }
        }
        return done == n ? terms : -1;
    }
}
