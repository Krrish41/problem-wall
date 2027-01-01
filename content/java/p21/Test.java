import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(21);
        for (int t = 0; t < 4000; t++) {
            int[] a = r.ints(r.nextInt(7), -9, 10).sorted().toArray();
            int[] b = r.ints(r.nextInt(7), -9, 10).sorted().toArray();
            int[] want = new int[a.length + b.length];
            System.arraycopy(a, 0, want, 0, a.length);
            System.arraycopy(b, 0, want, a.length, b.length);
            Arrays.sort(want);
            ListNode got = new Solution().mergeTwoLists(Check.list(a), Check.list(b));
            Check.same(Check.values(got), want, Arrays.toString(a) + " and " + Arrays.toString(b));
        }
    }
}
