class Test {
    public static void main(String[] args) {
        for (int n = 1; n <= 40; n++) {
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = 3 * i - 20;
            for (int target = -25; target <= 3 * n - 15; target++) {
                int want = -1;
                for (int i = 0; i < n; i++) if (a[i] == target) want = i;
                Check.same(new Solution().search(a, target), want, n + " numbers, target " + target);
            }
        }
    }
}
