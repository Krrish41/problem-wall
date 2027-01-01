class Test {

    public static void main(String[] args) {
        for (int len = 1; len <= 25; len++) {
            for (int n = 1; n <= len; n++) {
                int[] a = new int[len], want = new int[len - 1];
                for (int i = 0, j = 0; i < len; i++) {
                    a[i] = i;
                    if (i != len - n) want[j++] = i;
                }
                Check.same(Check.values(new Solution().removeNthFromEnd(Check.list(a), n)), want, len + " nodes, n = " + n);
            }
        }
    }
}
