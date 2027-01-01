class Solution {
    public boolean canJump(int[] nums) {
        int furthest = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > furthest) return false;             // nobody gets here
            furthest = Math.max(furthest, i + nums[i]);
        }
        return true;
    }
}
