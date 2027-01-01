class Test {
    public static void main(String[] args) {
        for (int n = 0; n <= 14; n++) {
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = i * i - 9;
            for (int k = 1; k <= 16; k++) {
                int[] want = a.clone();
                for (int from = 0; from + k <= n; from += k) {
                    for (int i = 0; i < k; i++) want[from + i] = a[from + k - 1 - i];
                }
                int[] got = Check.values(new Solution().reverseKGroup(Check.list(a), k));
                Check.same(got, want, n + " nodes in groups of " + k);
            }
        }
    }
}
