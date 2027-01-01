import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(11);
        for (int t = 0; t < 4000; t++) {
            int[] h = new int[2 + r.nextInt(11)];
            for (int i = 0; i < h.length; i++) h[i] = r.nextInt(10);
            int want = 0;
            for (int i = 0; i < h.length; i++) {
                for (int j = i + 1; j < h.length; j++) want = Math.max(want, (j - i) * Math.min(h[i], h[j]));
            }
            Check.same(new Solution().maxArea(h), want, Arrays.toString(h));
        }
    }
}
