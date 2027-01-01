class Solution {
    public boolean canPartition(int[] nums) {
        int total = 0;
        for (int x : nums) total += x;
        if (total % 2 == 1) return false;
        int half = total / 2;
        boolean[] can = new boolean[half + 1];
        can[0] = true;                          // take nothing
        for (int x : nums) {
            for (int sum = half; sum >= x; sum--) {
                if (can[sum - x]) can[sum] = true;
            }
        }
        return can[half];
    }
}
