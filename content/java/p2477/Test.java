import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(2477);
        for (int t = 0; t < 4000; t++) {
            int n = 1 + r.nextInt(12), seats = 1 + r.nextInt(5);
            // parent[i] < i builds a tree. Then the names are mixed, 0 stays the capital.
            int[] parent = new int[n], over = new int[n];
            List<Integer> names = new ArrayList<>();
            for (int i = 1; i < n; i++) names.add(i);
            Collections.shuffle(names, r);
            names.add(0, 0);
            List<int[]> roads = new ArrayList<>();
            for (int i = 1; i < n; i++) {
                parent[i] = r.nextInt(i);
                int a = names.get(i), b = names.get(parent[i]);
                roads.add(r.nextBoolean() ? new int[] {a, b} : new int[] {b, a});
            }
            Collections.shuffle(roads, r);
            // Let every person walk to the capital and count the people on each road.
            for (int i = 1; i < n; i++) for (int at = i; at != 0; at = parent[at]) over[at]++;
            long want = 0;
            for (int i = 1; i < n; i++) want += (long) Math.ceil(over[i] / (double) seats);
            int[][] input = roads.toArray(new int[0][]);
            Check.same(new Solution().minimumFuelCost(input, seats), want, Check.show(input) + " with " + seats + " seats");
        }
    }
}
