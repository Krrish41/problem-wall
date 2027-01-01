import java.util.*;

class Solution {
    public int networkDelayTime(int[][] times, int n, int k) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] t : times) near.get(t[0]).add(new int[] {t[1], t[2]});
        boolean[] done = new boolean[n + 1];
        int open = n;
        PriorityQueue<int[]> queue =                // pairs {computer, time}
            new PriorityQueue<>((a, b) -> Integer.compare(a[1], b[1]));
        queue.add(new int[] {k, 0});
        while (!queue.isEmpty()) {
            int[] now = queue.remove();
            int computer = now[0], time = now[1];
            if (done[computer]) continue;
            done[computer] = true;
            if (--open == 0) return time;
            for (int[] next : near.get(computer)) {
                queue.add(new int[] {next[0], time + next[1]});
            }
        }
        return -1;
    }
}
