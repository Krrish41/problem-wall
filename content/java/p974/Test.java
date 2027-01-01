import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(974);
        for (int t = 0; t < 6000; t++) {
            int[] a = r.ints(1 + r.nextInt(12), -12, 13).toArray();
            int k = 2 + r.nextInt(8), want = 0;
            for (int i = 0; i < a.length; i++) {
                for (int j = i, sum = 0; j < a.length; j++) {
                    sum += a[j];
                    if (sum % k == 0) want++;
                }
            }
            Check.same(new Solution().subarraysDivByK(a, k), want, Arrays.toString(a) + " with " + k);
        }
    }
}
