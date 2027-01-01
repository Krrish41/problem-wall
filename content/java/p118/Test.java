import java.math.BigInteger;
import java.util.*;

class Test {
    static BigInteger factorial(int n) {
        BigInteger f = BigInteger.ONE;
        for (int i = 2; i <= n; i++) f = f.multiply(BigInteger.valueOf(i));
        return f;
    }

    public static void main(String[] args) {
        for (int n = 1; n <= 30; n++) {
            List<List<Integer>> want = new ArrayList<>();
            for (int r = 0; r < n; r++) {
                List<Integer> row = new ArrayList<>();
                for (int c = 0; c <= r; c++) row.add(factorial(r).divide(factorial(c).multiply(factorial(r - c))).intValueExact());
                want.add(row);
            }
            Check.same(new Solution().generate(n), want, n + " rows");
        }
    }
}
