import java.util.*;

class Template {
    // near.get(a) holds pairs {b, cost}. The cheapest way to every spot.
    static int[] cheapest(List<List<int[]>> near, int start) {
        int[] cost = new int[near.size()];
        Arrays.fill(cost, Integer.MAX_VALUE);
        cost[start] = 0;
        PriorityQueue<int[]> queue =                // pairs {spot, cost}
            new PriorityQueue<>((a, b) -> Integer.compare(a[1], b[1]));
        queue.add(new int[] {start, 0});
        while (!queue.isEmpty()) {
            int[] now = queue.remove();
            if (now[1] > cost[now[0]]) continue;    // an old entry
            for (int[] edge : near.get(now[0])) {
                int next = now[1] + edge[1];
                if (next >= cost[edge[0]]) continue;
                cost[edge[0]] = next;               // a better way
                queue.add(new int[] {edge[0], next});
            }
        }
        return cost;
    }
}
