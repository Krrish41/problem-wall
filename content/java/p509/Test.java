class Test {
    static int calls;

    static int plain(int n) {
        calls++;
        return n < 2 ? n : plain(n - 1) + plain(n - 2);
    }

    public static void main(String[] args) {
        for (int n = 0; n <= 30; n++) {
            calls = 0;
            Check.same(new Solution().fib(n), plain(n), "number " + n);
        }
        Check.same(calls, 2_692_537, "calls of the plain recursion for 30, as the page says");
    }
}
