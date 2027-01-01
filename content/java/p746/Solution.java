class Solution {
    public int minCostClimbingStairs(int[] cost) {
        int before = 0, last = 0;                // standing on 0 or 1 is free
        for (int i = 2; i <= cost.length; i++) {
            int now = Math.min(last + cost[i - 1], before + cost[i - 2]);
            before = last;
            last = now;
        }
        return last;
    }
}
