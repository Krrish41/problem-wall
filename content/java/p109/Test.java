import java.util.*;

class Test {
    static List<Integer> inOrder = new ArrayList<>();

    // The height, and an error if the two sides of any node differ by more than one.
    static int height(TreeNode node) {
        if (node == null) return 0;
        int left = height(node.left);
        inOrder.add(node.val);
        int right = height(node.right);
        if (Math.abs(left - right) > 1) throw new AssertionError("not balanced at " + node.val);
        return 1 + Math.max(left, right);
    }

    public static void main(String[] args) {
        Random r = new Random(109);
        for (int n = 0; n < 300; n++) {
            int[] a = new int[n];
            for (int i = 0, x = -500; i < n; i++) a[i] = x += 1 + r.nextInt(5);
            inOrder.clear();
            height(new Solution().sortedListToBST(Check.list(a)));
            Check.same(inOrder.stream().mapToInt(x -> x).toArray(), a, n + " nodes in order");
        }
    }
}
