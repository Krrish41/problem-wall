import java.util.function.IntPredicate;

class Template {
    // The smallest value in lo..hi that works. hi must work.
    static int smallest(int lo, int hi, IntPredicate works) {
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (works.test(mid)) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    }
}
