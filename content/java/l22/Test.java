import java.util.*;

class Test {
    static List<List<int[]>> graph(int n, int[][] roads) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i < n; i++) near.add(new ArrayList<>());
        for (int[] road : roads) {
            near.get(road[0]).add(new int[] {road[1], road[2]});
            near.get(road[1]).add(new int[] {road[0], road[2]});
        }
        return near;
    }

    public static void main(String[] args) {
        int[][] example = {{0, 1, 4}, {0, 2, 7}, {1, 2, 5}, {1, 3, 9}, {2, 3, 3}, {3, 4, 6}};
        Check.same(Example.tallest(graph(5, example), 0, 4), 5, "the example");
        Random r = new Random(22);
        for (int t = 0; t < 4000; t++) {
            int n = 2 + r.nextInt(7);
            int[][] roads = new int[r.nextInt(2 * n)][];
            for (int i = 0; i < roads.length; i++) roads[i] = new int[] {r.nextInt(n), r.nextInt(n), 1 + r.nextInt(12)};
            // Improve over every road, n times. No queue, so a different way to the same answer.
            long[] cost = new long[n], height = new long[n];
            Arrays.fill(cost, Integer.MAX_VALUE);
            cost[0] = 0;
            height[0] = Integer.MAX_VALUE;
            for (int round = 0; round < n; round++) {
                for (int[] road : roads) {
                    for (int way = 0; way < 2; way++) {
                        int a = road[way], b = road[1 - way];
                        if (cost[a] < Integer.MAX_VALUE) cost[b] = Math.min(cost[b], cost[a] + road[2]);
                        height[b] = Math.max(height[b], Math.min(height[a], road[2]));
                    }
                }
            }
            String what = Arrays.deepToString(roads);
            int[] want = Arrays.stream(cost).mapToInt(x -> (int) x).toArray();
            Check.same(Template.cheapest(graph(n, roads), 0), want, "cheapest with " + what);
            for (int to = 1; to < n; to++) Check.same(Example.tallest(graph(n, roads), 0, to), (int) height[to], "0 to " + to + " with " + what);
        }
    }
}
