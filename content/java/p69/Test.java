class Test {

    public static void main(String[] args) {
        for (int x = 0; x <= 100_000; x++) Check.same(new Solution().mySqrt(x), (int) Math.sqrt(x), "root of " + x);
        for (int x = Integer.MAX_VALUE; x > Integer.MAX_VALUE - 1000; x--) {
            Check.same(new Solution().mySqrt(x), (int) Math.sqrt(x), "root of " + x);
        }
    }
}
