class Solution {
    public int[] singleNumber(int[] nums) {
        int both = 0;
        for (int x : nums) both ^= x;           // a ^ b is left
        int bit = both & -both;                 // one place where they differ
        int first = 0;
        for (int x : nums) {
            if ((x & bit) != 0) first ^= x;
        }
        return new int[] {first, both ^ first};
    }
}
