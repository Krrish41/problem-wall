import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(1480);
        for (int t = 0; t < 2000; t++) {
            int[] a = new int[1 + r.nextInt(12)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(21) - 10;
            int[] want = new int[a.length];
            for (int i = 0, sum = 0; i < a.length; i++) want[i] = sum += a[i];
            Check.same(new Solution().runningSum(a.clone()), want, Arrays.toString(a));
        }
    }
}
