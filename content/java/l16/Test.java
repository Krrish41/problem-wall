import java.util.*;

class Test {
    static void collect(TreeNode node, List<TreeNode> all) {
        if (node == null) return;
        all.add(node);
        collect(node.left, all);
        collect(node.right, all);
    }

    // The largest sum from this node down to any empty place.
    static int down(TreeNode node) {
        return node == null ? 0 : node.val + Math.max(down(node.left), down(node.right));
    }

    public static void main(String[] args) {
        TreeNode two = new TreeNode(2, new TreeNode(4), new TreeNode(-6));
        TreeNode three = new TreeNode(3, null, new TreeNode(5));
        Check.same(new Example().largestSubtree(new TreeNode(-1, two, three)), 8, "the example");
        Random r = new Random(16);
        for (int t = 0; t < 3000; t++) {
            TreeNode root = Check.tree(r, 1 + r.nextInt(12), -9, 9);
            List<TreeNode> all = new ArrayList<>();
            collect(root, all);
            int subtree = Integer.MIN_VALUE, bend = Integer.MIN_VALUE;
            for (TreeNode node : all) {
                List<TreeNode> below = new ArrayList<>();
                collect(node, below);
                subtree = Math.max(subtree, below.stream().mapToInt(x -> x.val).sum());
                bend = Math.max(bend, node.val + down(node.left) + down(node.right));
            }
            Check.same(new Example().largestSubtree(root), subtree, "subtree of tree " + t);
            Check.same(new Template().answer(root), bend, "template on tree " + t);
        }
    }
}
