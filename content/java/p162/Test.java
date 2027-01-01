import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(162);
        for (int t = 0; t < 8000; t++) {
            int[] a = new int[1 + r.nextInt(12)];
            for (int i = 0; i < a.length; i++) {
                do a[i] = r.nextInt(20) - 10;
                while (i > 0 && a[i] == a[i - 1]);
            }
            int at = new Solution().findPeakElement(a);
            boolean peak = (at == 0 || a[at - 1] < a[at]) && (at == a.length - 1 || a[at + 1] < a[at]);
            Check.same(peak, true, "place " + at + " in " + Arrays.toString(a));
        }
    }
}
