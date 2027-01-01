class Test {

    public static void main(String[] args) {
        for (int n = 0; n <= 30; n++) {
            int[] a = new int[n], want = new int[n];
            for (int i = 0; i < n; i++) a[i] = want[n - 1 - i] = i * 5 % 11;
            Check.same(Check.values(new Solution().reverseList(Check.list(a))), want, n + " nodes");
        }
    }
}
