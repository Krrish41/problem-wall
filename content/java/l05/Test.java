import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(5);
        for (int t = 0; t < 3000; t++) {
            int[] a = new int[1 + r.nextInt(10)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(9) - 4;
            int k = r.nextInt(9) - 4, count = 0;
            Example e = new Example(a);
            for (int i = 0; i < a.length; i++) {
                for (int j = i, sum = 0; j < a.length; j++) {
                    sum += a[j];
                    if (sum == k) count++;
                    Check.same(e.sum(i, j), sum, "range");
                }
            }
            Check.same(Template.count(a, k), count, Arrays.toString(a) + " " + k);
        }
    }
}
