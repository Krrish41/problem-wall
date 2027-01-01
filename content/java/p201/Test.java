import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(new Solution().rangeBitwiseAnd(18, 23), 16, "the example");
        Check.same(new Solution().rangeBitwiseAnd(0, Integer.MAX_VALUE), 0, "the whole range");
        Check.same(new Solution().rangeBitwiseAnd(Integer.MAX_VALUE, Integer.MAX_VALUE), Integer.MAX_VALUE, "one number");
        for (int left = 0; left < 200; left++) {
            int want = left;
            for (int right = left; right < 300; right++) {
                want &= right;
                Check.same(new Solution().rangeBitwiseAnd(left, right), want, left + " to " + right);
            }
        }
        Random r = new Random(201);
        for (int t = 0; t < 2000; t++) {
            int left = r.nextInt(Integer.MAX_VALUE - 2000), right = left + r.nextInt(2000), want = left;
            for (int x = left; x <= right; x++) want &= x;
            Check.same(new Solution().rangeBitwiseAnd(left, right), want, left + " to " + right);
        }
    }
}
