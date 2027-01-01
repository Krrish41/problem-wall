class Solution {
    public int[] productExceptSelf(int[] nums) {
        int[] out = new int[nums.length];
        out[0] = 1;
        for (int i = 1; i < nums.length; i++) out[i] = out[i - 1] * nums[i - 1];
        int after = 1;
        for (int i = nums.length - 1; i >= 0; i--) {
            out[i] *= after;
            after *= nums[i];
        }
        return out;
    }
}
