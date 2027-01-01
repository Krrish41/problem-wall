import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(6);
        for (int t = 0; t < 3000; t++) {
            int from = r.nextInt(5), border = from + r.nextInt(30), hi = border + r.nextInt(10);
            Check.same(Template.smallest(from, hi, v -> v >= border), border, "border " + border);
            int[] a = new int[1 + r.nextInt(5)];
            for (int i = 0; i < a.length; i++) a[i] = 1 + r.nextInt(20);
            int k = 1 + r.nextInt(30), want = 0;
            for (int len = 1; len <= 20; len++) {
                int pieces = 0;
                for (int x : a) pieces += x / len;
                if (pieces >= k) want = len;
            }
            Check.same(Example.longest(a, k), want, Arrays.toString(a) + " " + k);
        }
    }
}
