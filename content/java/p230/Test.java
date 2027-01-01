import java.util.*;

class Test {
    static TreeNode insert(TreeNode root, int x) {
        if (root == null) return new TreeNode(x);
        if (x < root.val) root.left = insert(root.left, x);
        if (x > root.val) root.right = insert(root.right, x);
        return root;
    }

    public static void main(String[] args) {
        Random r = new Random(230);
        for (int t = 0; t < 2000; t++) {
            TreeSet<Integer> sorted = new TreeSet<>();
            TreeNode root = null;
            int n = 1 + r.nextInt(12);
            for (int i = 0; i < n; i++) {
                int x = r.nextInt(40);
                sorted.add(x);
                root = insert(root, x);
            }
            int k = 0;
            for (int want : sorted) Check.same(new Solution().kthSmallest(root, ++k), want, "number " + k + " of " + sorted);
        }
    }
}
