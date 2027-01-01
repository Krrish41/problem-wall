class Solution {
    public int lengthOfLIS(int[] nums) {
        int[] last = new int[nums.length];
        int size = 0;
        for (int x : nums) {
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (last[mid] < x) lo = mid + 1;
                else hi = mid;
            }
            last[lo] = x;
            if (lo == size) size++;
        }
        return size;
    }
}
