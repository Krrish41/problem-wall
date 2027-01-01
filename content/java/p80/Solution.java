class Solution {
    public int removeDuplicates(int[] nums) {
        int size = 0;
        for (int x : nums) {
            if (size < 2 || nums[size - 2] != x) {
                nums[size] = x;
                size++;
            }
        }
        return size;
    }
}
