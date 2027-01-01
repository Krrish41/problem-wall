import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(4);
        for (int t = 0; t < 4000; t++) {
            int[] a = new int[r.nextInt(10)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(12) - 3;
            Arrays.sort(a);
            int target = r.nextInt(20) - 5;
            boolean want = false;
            for (int i = 0; i < a.length; i++) {
                for (int j = i + 1; j < a.length; j++) want |= a[i] + a[j] == target;
            }
            int[] got = Template.pair(a, target);
            Check.same(got != null, want, Arrays.toString(a) + " " + target);
            if (got != null) Check.same(a[got[0]] + a[got[1]], target, "the pair");
            int[] copy = a.clone();
            int[] distinct = Arrays.stream(a).distinct().toArray();
            int n = Example.unique(copy);
            Check.same(Arrays.copyOf(copy, n), distinct, Arrays.toString(a));
        }
    }
}
