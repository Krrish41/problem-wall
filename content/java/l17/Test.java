import java.util.*;

class Test {
    static TreeNode insert(TreeNode root, int x) {
        if (root == null) return new TreeNode(x);
        if (x < root.val) root.left = insert(root.left, x);
        if (x > root.val) root.right = insert(root.right, x);
        return root;
    }

    public static void main(String[] args) {
        TreeNode example = null;
        for (int x : new int[] {20, 10, 30, 5, 15, 25, 40}) example = insert(example, x);
        Check.same(Example.nextLarger(example, 15), 20, "the example");
        Random r = new Random(17);
        for (int t = 0; t < 3000; t++) {
            TreeNode root = null;
            TreeSet<Integer> sorted = new TreeSet<>();
            int n = r.nextInt(12);
            for (int i = 0; i < n; i++) {
                int x = r.nextInt(30);
                sorted.add(x);
                root = insert(root, x);
            }
            Check.same(Template.inOrder(root), new ArrayList<>(sorted), "in order");
            int x = r.nextInt(32) - 1;
            Check.same(Example.nextLarger(root, x), sorted.higher(x), "after " + x + " in " + sorted);
        }
    }
}
