import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(92);
        for (int t = 0; t < 5000; t++) {
            int[] a = r.ints(1 + r.nextInt(10), -50, 50).toArray();
            int left = 1 + r.nextInt(a.length), right = left + r.nextInt(a.length - left + 1);
            int[] want = a.clone();
            for (int i = left; i <= right; i++) want[i - 1] = a[right - 1 - (i - left)];
            ListNode got = new Solution().reverseBetween(Check.list(a), left, right);
            Check.same(Check.values(got), want, Arrays.toString(a) + " from " + left + " to " + right);
        }
    }
}
