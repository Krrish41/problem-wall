class Template {
    // The first index whose value is at least target, or a.length.
    static int firstAtLeast(int[] a, int target) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] < target) {
                lo = mid + 1;   // mid is too small: out
            } else {
                hi = mid;       // mid may be the answer
            }
        }
        return lo;
    }
}
