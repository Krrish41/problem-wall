import java.util.*;

class Test {
    static TreeNode insert(TreeNode root, int x) {
        if (root == null) return new TreeNode(x);
        if (x < root.val) root.left = insert(root.left, x);
        if (x > root.val) root.right = insert(root.right, x);
        return root;
    }

    static void inOrder(TreeNode node, List<Integer> out) {
        if (node == null) return;
        inOrder(node.left, out);
        out.add(node.val);
        inOrder(node.right, out);
    }

    public static void main(String[] args) {
        Random r = new Random(450);
        for (int t = 0; t < 3000; t++) {
            TreeSet<Integer> sorted = new TreeSet<>();
            TreeNode root = null;
            int n = r.nextInt(12);
            for (int i = 0; i < n; i++) {
                int x = r.nextInt(20);
                sorted.add(x);
                root = insert(root, x);
            }
            // Delete until nothing is left. Sorted in order means: still a search tree.
            for (int step = 0; step < 15; step++) {
                int key = r.nextInt(20);
                String what = key + " out of " + sorted;
                sorted.remove(key);
                root = new Solution().deleteNode(root, key);
                List<Integer> got = new ArrayList<>();
                inOrder(root, got);
                Check.same(got, new ArrayList<>(sorted), what);
            }
        }
    }
}
