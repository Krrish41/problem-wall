class Test {

    public static void main(String[] args) {
        for (int n = 0; n <= 30; n++) {
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = i / 2 * 3;
            for (int t = -2; t <= 50; t++) {
                int want = 0;
                while (want < n && a[want] < t) want++;
                Check.same(Template.firstAtLeast(a, t), want, n + " numbers, target " + t);
            }
        }
        for (int n = 1; n <= 60; n++) {
            for (int bad = 1; bad <= n; bad++) {
                int b = bad;
                Check.same(Example.firstBad(n, v -> v >= b), bad, n + " versions, bad from " + bad);
            }
        }
    }
}
