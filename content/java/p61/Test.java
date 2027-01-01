class Test {
    public static void main(String[] args) {
        int[] ks = {0, 1, 2, 3, 4, 5, 7, 12, 100, 2_000_000_000};
        for (int n = 0; n <= 12; n++) {
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = i;
            for (int k : ks) {
                int[] want = new int[n];
                for (int i = 0; i < n; i++) want[(int) ((i + (long) k) % n)] = a[i];
                Check.same(Check.values(new Solution().rotateRight(Check.list(a), k)), want, n + " nodes, k = " + k);
            }
        }
    }
}
