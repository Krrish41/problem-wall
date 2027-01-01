import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(300);
        for (int t = 0; t < 4000; t++) {
            int[] a = r.ints(1 + r.nextInt(11), -4, 8).toArray();
            int want = 0;
            for (int set = 1; set < 1 << a.length; set++) {
                int before = Integer.MIN_VALUE;
                boolean rises = true;
                for (int i = 0; i < a.length && rises; i++) {
                    if ((set >> i & 1) == 0) continue;
                    rises = a[i] > before;
                    before = a[i];
                }
                if (rises) want = Math.max(want, Integer.bitCount(set));
            }
            Check.same(new Solution().lengthOfLIS(a), want, Arrays.toString(a));
        }
    }
}
