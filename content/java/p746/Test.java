import java.util.*;

class Test {
    static int climb(int[] cost, int i) {
        if (i >= cost.length) return 0;
        return cost[i] + Math.min(climb(cost, i + 1), climb(cost, i + 2));
    }

    public static void main(String[] args) {
        Check.same(new Solution().minCostClimbingStairs(new int[] {3, 8, 2, 6, 1}), 6, "the example");
        Random r = new Random(746);
        for (int t = 0; t < 3000; t++) {
            int[] cost = new int[2 + r.nextInt(10)];
            for (int i = 0; i < cost.length; i++) cost[i] = r.nextInt(12);
            Check.same(new Solution().minCostClimbingStairs(cost), Math.min(climb(cost, 0), climb(cost, 1)), Arrays.toString(cost));
        }
    }
}
