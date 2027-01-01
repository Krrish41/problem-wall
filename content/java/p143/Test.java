import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(143);
        for (int n = 1; n <= 200; n++) {
            int[] a = r.ints(n, 1, 1000).toArray(), want = new int[n];
            for (int i = 0, lo = 0, hi = n - 1; i < n; i++) want[i] = i % 2 == 0 ? a[lo++] : a[hi--];
            ListNode head = Check.list(a);
            new Solution().reorderList(head);
            Check.same(Check.values(head), want, n + " nodes");
        }
    }
}
