import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(Example.span(new int[] {6, 3, 4, 2, 4, 7}), new int[] {1, 1, 2, 1, 4, 6}, "the example");
        Random r = new Random(14);
        for (int t = 0; t < 4000; t++) {
            int[] a = r.ints(1 + r.nextInt(12), 0, 7).toArray();
            int n = a.length;
            int[] span = new int[n], next = new int[n];
            for (int i = 0; i < n; i++) {
                int j = i;
                while (j >= 0 && a[j] <= a[i]) j--;
                span[i] = i - j;
                j = i;
                while (j < n && a[j] >= a[i]) j++;
                next[i] = j;
            }
            Check.same(Example.span(a), span, "span of " + Arrays.toString(a));
            Check.same(Template.nextSmaller(a), next, "next smaller of " + Arrays.toString(a));
        }
    }
}
