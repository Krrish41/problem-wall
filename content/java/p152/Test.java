import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(152);
        for (int t = 0; t < 4000; t++) {
            int[] a = new int[1 + r.nextInt(8)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(11) - 5;
            int want = a[0];
            for (int i = 0; i < a.length; i++) {
                for (int j = i, p = 1; j < a.length; j++) {
                    p *= a[j];
                    want = Math.max(want, p);
                }
            }
            Check.same(new Solution().maxProduct(a), want, Arrays.toString(a));
        }
    }
}
