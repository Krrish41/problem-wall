import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(153);
        for (int n = 1; n <= 40; n++) {
            int[] sorted = new int[n];
            for (int i = 0, x = -50; i < n; i++) sorted[i] = x += 1 + r.nextInt(6);
            for (int cut = 0; cut < n; cut++) {
                int[] a = new int[n];
                for (int i = 0; i < n; i++) a[i] = sorted[(i + cut) % n];
                Check.same(new Solution().findMin(a), sorted[0], Arrays.toString(a));
            }
        }
    }
}
