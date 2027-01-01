class Solution {
    public int rob(int[] nums) {
        int before = 0, best = 0;          // best up to the last two houses
        for (int money : nums) {
            int next = Math.max(best, before + money);
            before = best;
            best = next;
        }
        return best;
    }
}
