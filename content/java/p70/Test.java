class Test {
    static int count(int n) {
        return n < 2 ? 1 : count(n - 1) + count(n - 2);
    }

    public static void main(String[] args) {
        for (int n = 1; n <= 25; n++) Check.same(new Solution().climbStairs(n), count(n), "stairs " + n);
        // The largest result that fits in an int, computed here with long.
        long before = 1, now = 1;
        for (int i = 2; i <= 45; i++) {
            long next = before + now;
            before = now;
            now = next;
        }
        Check.same((long) new Solution().climbStairs(45), now, "stairs 45");
        Check.same(before + now > Integer.MAX_VALUE, true, "46 no longer fits");
    }
}
