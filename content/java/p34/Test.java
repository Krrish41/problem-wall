import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(2);
        for (int t = 0; t < 4000; t++) {
            int[] a = new int[r.nextInt(12)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(6);
            Arrays.sort(a);
            int x = r.nextInt(8) - 1, from = -1, to = -1;
            for (int i = 0; i < a.length; i++) {
                if (a[i] != x) continue;
                if (from < 0) from = i;
                to = i;
            }
            Check.same(new Solution().searchRange(a, x), new int[] {from, to}, Arrays.toString(a) + " " + x);
        }
    }
}
