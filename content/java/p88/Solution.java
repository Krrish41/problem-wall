class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
        int i = m - 1, j = n - 1;
        for (int to = m + n - 1; j >= 0; to--) {
            if (i >= 0 && nums1[i] > nums2[j]) nums1[to] = nums1[i--];
            else nums1[to] = nums2[j--];
        }
    }
}
