class Solution {
    public int singleNumber(int[] nums) {
        int all = 0;
        for (int x : nums) all ^= x;
        return all;
    }
}
