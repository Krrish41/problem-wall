import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(3);
        for (int t = 0; t < 3000; t++) {
            int[] a = new int[r.nextInt(12)], bits = new int[a.length];
            for (int i = 0; i < a.length; i++) {
                a[i] = r.nextInt(6);
                bits[i] = r.nextInt(2);
            }
            int limit = r.nextInt(12), best = 0, ones = 0;
            for (int i = 0; i < a.length; i++) {
                int sum = 0, zeros = 0;
                for (int j = i; j < a.length; j++) {
                    sum += a[j];
                    zeros += 1 - bits[j];
                    if (sum <= limit) best = Math.max(best, j - i + 1);
                    if (zeros <= 1) ones = Math.max(ones, j - i + 1);
                }
            }
            Check.same(Template.longest(a, limit), best, Arrays.toString(a) + " limit " + limit);
            Check.same(Example.longestOnes(bits), ones, Arrays.toString(bits));
        }
        Check.same(Example.longestOnes(new int[] {1, 1, 0, 1, 1, 1, 0, 1}), 6, "the example");
    }
}
