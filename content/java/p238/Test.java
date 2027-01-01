import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(238);
        for (int t = 0; t < 4000; t++) {
            int[] a = new int[2 + r.nextInt(8)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(9) - 4;
            int[] want = new int[a.length];
            for (int i = 0; i < a.length; i++) {
                want[i] = 1;
                for (int j = 0; j < a.length; j++) if (j != i) want[i] *= a[j];
            }
            Check.same(new Solution().productExceptSelf(a), want, Arrays.toString(a));
        }
    }
}
