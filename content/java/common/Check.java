import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Objects;

// What the tests of every problem share.
class Check {
    static void same(Object got, Object want, String what) {
        if (!Objects.deepEquals(got, want)) {
            throw new AssertionError(what + ": got " + show(got) + ", want " + show(want));
        }
    }

    static String show(Object o) {
        String s = Arrays.deepToString(new Object[] {o});
        return s.substring(1, s.length() - 1);
    }

    static ListNode list(int... values) {
        ListNode head = null;
        for (int i = values.length - 1; i >= 0; i--) head = new ListNode(values[i], head);
        return head;
    }

    static int[] values(ListNode head) {
        List<Integer> out = new ArrayList<>();
        for (; head != null; head = head.next) out.add(head.val);
        return out.stream().mapToInt(Integer::intValue).toArray();
    }

    // A random tree of n nodes with values from lo to hi, duplicates allowed.
    static TreeNode tree(java.util.Random r, int n, int lo, int hi) {
        if (n == 0) return null;
        int left = r.nextInt(n);
        return new TreeNode(lo + r.nextInt(hi - lo + 1), tree(r, left, lo, hi), tree(r, n - 1 - left, lo, hi));
    }

    // The values of every path from the root to a leaf, left to right.
    static List<List<Integer>> paths(TreeNode root) {
        List<List<Integer>> out = new ArrayList<>();
        if (root == null) return out;
        if (root.left == null && root.right == null) out.add(List.of(root.val));
        for (TreeNode child : new TreeNode[] {root.left, root.right}) {
            for (List<Integer> rest : paths(child)) {
                List<Integer> path = new ArrayList<>();
                path.add(root.val);
                path.addAll(rest);
                out.add(path);
            }
        }
        return out;
    }
}
