import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(560);
        for (int t = 0; t < 4000; t++) {
            int[] a = new int[1 + r.nextInt(12)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(7) - 3;
            int k = r.nextInt(9) - 4, want = 0;
            for (int i = 0; i < a.length; i++) {
                for (int j = i, sum = 0; j < a.length; j++) {
                    sum += a[j];
                    if (sum == k) want++;
                }
            }
            Check.same(new Solution().subarraySum(a, k), want, Arrays.toString(a) + " " + k);
        }
    }
}
