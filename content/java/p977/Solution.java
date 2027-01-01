class Solution {
    public int[] sortedSquares(int[] nums) {
        int[] out = new int[nums.length];
        int left = 0, right = nums.length - 1;
        for (int i = nums.length - 1; i >= 0; i--) {
            int x = Math.abs(nums[left]) > Math.abs(nums[right]) ? nums[left++] : nums[right--];
            out[i] = x * x;
        }
        return out;
    }
}
