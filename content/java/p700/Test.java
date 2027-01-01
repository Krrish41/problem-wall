import java.util.*;

class Test {
    static Map<Integer, TreeNode> nodes;

    static TreeNode insert(TreeNode root, int x) {
        if (root == null) {
            TreeNode node = new TreeNode(x);
            nodes.put(x, node);
            return node;
        }
        if (x < root.val) root.left = insert(root.left, x);
        if (x > root.val) root.right = insert(root.right, x);
        return root;
    }

    public static void main(String[] args) {
        Random r = new Random(700);
        for (int t = 0; t < 3000; t++) {
            nodes = new HashMap<>();
            TreeNode root = null;
            int n = 1 + r.nextInt(12);
            for (int i = 0; i < n; i++) root = insert(root, 1 + r.nextInt(25));
            int x = 1 + r.nextInt(25);
            if (new Solution().searchBST(root, x) != nodes.get(x)) throw new AssertionError(x + " in " + nodes.keySet());
        }
    }
}
