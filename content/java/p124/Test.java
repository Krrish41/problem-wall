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

    // The best way that starts at this node and doesn't go back.
    static int walk(TreeNode node, TreeNode from) {
        int more = 0;
        for (TreeNode other : near.get(node)) if (other != from) more = Math.max(more, walk(other, node));
        return node.val + more;
    }

    public static void main(String[] args) {
        Random r = new Random(124);
        for (int t = 0; t < 3000; t++) {
            TreeNode root = Check.tree(r, 1 + r.nextInt(12), -9, r.nextInt(3) == 0 ? -1 : 9);
            near = new HashMap<>();
            connect(root);
            int want = Integer.MIN_VALUE;
            for (TreeNode node : near.keySet()) want = Math.max(want, walk(node, null));
            Check.same(new Solution().maxPathSum(root), want, "tree " + t);
        }
    }
}
