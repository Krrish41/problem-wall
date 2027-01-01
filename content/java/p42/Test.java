import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(42);
        for (int t = 0; t < 5000; t++) {
            int[] h = new int[1 + r.nextInt(12)];
            for (int i = 0; i < h.length; i++) h[i] = r.nextInt(8);
            int want = 0;
            for (int i = 0; i < h.length; i++) {
                int a = 0, b = 0;
                for (int j = 0; j <= i; j++) a = Math.max(a, h[j]);
                for (int j = i; j < h.length; j++) b = Math.max(b, h[j]);
                want += Math.min(a, b) - h[i];
            }
            Check.same(new Solution().trap(h), want, Arrays.toString(h));
        }
    }
}
