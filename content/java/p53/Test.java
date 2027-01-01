import java.util.*;

class Test {
    static int slow(int[] a) {
        int best = Integer.MIN_VALUE;
        for (int i = 0; i < a.length; i++) {
            int sum = 0;
            for (int j = i; j < a.length; j++) {
                sum += a[j];
                best = Math.max(best, sum);
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Random r = new Random(53);
        for (int t = 0; t < 5000; t++) {
            int[] a = new int[1 + r.nextInt(12)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(21) - (t % 5 == 0 ? 21 : 10);
            Check.same(new Solution().maxSubArray(a), slow(a), Arrays.toString(a));
        }
    }
}
