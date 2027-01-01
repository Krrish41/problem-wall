import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(525);
        for (int t = 0; t < 4000; t++) {
            int[] a = new int[1 + r.nextInt(14)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(2);
            int want = 0;
            for (int i = 0; i < a.length; i++) {
                for (int j = i, d = 0; j < a.length; j++) {
                    d += a[j] == 1 ? 1 : -1;
                    if (d == 0) want = Math.max(want, j - i + 1);
                }
            }
            Check.same(new Solution().findMaxLength(a), want, Arrays.toString(a));
        }
    }
}
