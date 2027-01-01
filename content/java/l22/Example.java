import java.util.*;

class Example {
    // near.get(a) holds pairs {b, height of the bridge}.
    // The tallest truck that can drive from one spot to another, 0 if none can.
    static int tallest(List<List<int[]>> near, int from, int to) {
        int[] best = new int[near.size()];
        best[from] = Integer.MAX_VALUE;
        PriorityQueue<int[]> queue =                // the largest value first
            new PriorityQueue<>((a, b) -> Integer.compare(b[1], a[1]));
        queue.add(new int[] {from, best[from]});
        while (!queue.isEmpty()) {
            int[] now = queue.remove();
            if (now[0] == to) return now[1];
            if (now[1] < best[now[0]]) continue;    // an old entry
            for (int[] road : near.get(now[0])) {
                int next = Math.min(now[1], road[1]);
                if (next <= best[road[0]]) continue;
                best[road[0]] = next;
                queue.add(new int[] {road[0], next});
            }
        }
        return 0;
    }
}
