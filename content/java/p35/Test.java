class Test {

    public static void main(String[] args) {
        for (int n = 1; n <= 40; n++) {
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = 2 * i;
            for (int t = -3; t <= 2 * n + 2; t++) {
                int want = 0;
                while (want < n && a[want] < t) want++;
                Check.same(new Solution().searchInsert(a, t), want, n + " numbers, target " + t);
            }
        }
    }
}
