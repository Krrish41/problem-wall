import java.util.*;

class Test {
    static int deepest;
    static int value;

    // Depth first, left before right: the first node that is deeper than all before it.
    static void walk(TreeNode node, int depth) {
        if (node == null) return;
        if (depth > deepest) {
            deepest = depth;
            value = node.val;
        }
        walk(node.left, depth + 1);
        walk(node.right, depth + 1);
    }

    public static void main(String[] args) {
        Random r = new Random(513);
        for (int t = 0; t < 4000; t++) {
            TreeNode root = Check.tree(r, 1 + r.nextInt(14), -50, 50);
            deepest = -1;
            walk(root, 0);
            Check.same(new Solution().findBottomLeftValue(root), value, "tree " + t);
        }
    }
}
