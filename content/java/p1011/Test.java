import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(1011);
        for (int t = 0; t < 3000; t++) {
            int[] w = new int[1 + r.nextInt(7)];
            for (int i = 0; i < w.length; i++) w[i] = 1 + r.nextInt(12);
            int days = 1 + r.nextInt(w.length);
            Check.same(new Solution().shipWithinDays(w, days), best(w, 0, days), Arrays.toString(w) + " " + days);
        }
    }

    // Every way of cutting the rest into at most the remaining days.
    static int best(int[] w, int from, int days) {
        int sum = 0, best = Integer.MAX_VALUE;
        for (int i = from; i < w.length; i++) {
            sum += w[i];
            if (i == w.length - 1) best = Math.min(best, sum);
            else if (days > 1) best = Math.min(best, Math.max(sum, best(w, i + 1, days - 1)));
        }
        return best;
    }
}
