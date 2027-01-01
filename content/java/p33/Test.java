class Test {

    public static void main(String[] args) {
        for (int n = 1; n <= 20; n++) {
            for (int turn = 0; turn < n; turn++) {
                int[] a = new int[n];
                for (int i = 0; i < n; i++) a[i] = 2 * ((i + turn) % n);
                for (int t = -2; t <= 2 * n; t++) {
                    int want = -1;
                    for (int i = 0; i < n; i++) if (a[i] == t) want = i;
                    Check.same(new Solution().search(a, t), want, n + " numbers, turned " + turn + ", target " + t);
                }
            }
        }
    }
}
