import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(128);
        for (int t = 0; t < 5000; t++) {
            int[] a = r.ints(r.nextInt(13), -8, 12).toArray();
            int[] sorted = a.clone();
            Arrays.sort(sorted);
            int want = 0, run = 0;
            for (int i = 0; i < sorted.length; i++) {
                if (i > 0 && sorted[i] == sorted[i - 1]) continue;
                run = i > 0 && sorted[i] == sorted[i - 1] + 1 ? run + 1 : 1;
                want = Math.max(want, run);
            }
            Check.same(new Solution().longestConsecutive(a), want, Arrays.toString(a));
        }
    }
}
