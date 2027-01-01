import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(435);
        for (int t = 0; t < 3000; t++) {
            int[][] a = new int[1 + r.nextInt(8)][];
            for (int i = 0; i < a.length; i++) {
                int from = r.nextInt(12) - 6;
                a[i] = new int[] {from, from + 1 + r.nextInt(5)};
            }
            int most = 0;
            for (int set = 0; set < 1 << a.length; set++) {
                boolean fits = true;
                for (int i = 0; i < a.length; i++) {
                    for (int j = i + 1; j < a.length; j++) {
                        boolean both = (set >> i & 1) == 1 && (set >> j & 1) == 1;
                        if (both && a[i][0] < a[j][1] && a[j][0] < a[i][1]) fits = false;
                    }
                }
                if (fits) most = Math.max(most, Integer.bitCount(set));
            }
            Check.same(new Solution().eraseOverlapIntervals(a), a.length - most, Arrays.deepToString(a));
        }
    }
}
