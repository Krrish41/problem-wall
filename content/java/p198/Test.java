import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(198);
        for (int t = 0; t < 3000; t++) {
            int[] a = r.ints(1 + r.nextInt(10), 0, 12).toArray();
            int want = 0;
            for (int set = 0; set < 1 << a.length; set++) {
                if ((set & set << 1) != 0) continue;    // two neighbours
                int sum = 0;
                for (int i = 0; i < a.length; i++) if ((set >> i & 1) == 1) sum += a[i];
                want = Math.max(want, sum);
            }
            Check.same(new Solution().rob(a), want, Arrays.toString(a));
        }
    }
}
