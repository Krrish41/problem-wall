import java.util.*;

class Test {
    static Map<TreeNode, List<TreeNode>> near;

    static void connect(TreeNode node) {
        near.putIfAbsent(node, new ArrayList<>());
        for (TreeNode child : new TreeNode[] {node.left, node.right}) {
            if (child == null) continue;
            near.get(node).add(child);
            near.computeIfAbsent(child, k -> new ArrayList<>()).add(node);
            connect(child);
        }
    }

    // The distance to the node that is furthest away.
    static int furthest(TreeNode node, TreeNode from) {
        int far = 0;
        for (TreeNode other : near.get(node)) {
            if (other != from) far = Math.max(far, 1 + furthest(other, node));
        }
        return far;
    }

    public static void main(String[] args) {
        Random r = new Random(543);
        for (int t = 0; t < 3000; t++) {
            TreeNode root = Check.tree(r, 1 + r.nextInt(14), 0, 9);
            near = new HashMap<>();
            connect(root);
            int want = 0;
            for (TreeNode node : near.keySet()) want = Math.max(want, furthest(node, null));
            Check.same(new Solution().diameterOfBinaryTree(root), want, "tree " + t);
        }
    }
}
