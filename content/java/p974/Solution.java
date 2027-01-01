class Solution {
    public int subarraysDivByK(int[] nums, int k) {
        int[] seen = new int[k];
        seen[0] = 1;                        // the empty beginning
        int rest = 0, count = 0;
        for (int x : nums) {
            rest = ((rest + x) % k + k) % k;
            count += seen[rest];
            seen[rest]++;
        }
        return count;
    }
}
