class Solution {
    public int maxSubArray(int[] nums) {
        int here = nums[0];
        int best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            here = Math.max(nums[i], here + nums[i]);
            best = Math.max(best, here);
        }
        return best;
    }
}
