import java.util.*;

class Test {
    static void walk(TreeNode node, int depth, long place, Map<Integer, TreeSet<Long>> levels) {
        if (node == null) return;
        levels.computeIfAbsent(depth, k -> new TreeSet<>()).add(place);
        walk(node.left, depth + 1, 2 * place, levels);
        walk(node.right, depth + 1, 2 * place + 1, levels);
    }

    public static void main(String[] args) {
        Random r = new Random(662);
        for (int t = 0; t < 4000; t++) {
            TreeNode root = Check.tree(r, 1 + r.nextInt(18), 0, 9);
            Map<Integer, TreeSet<Long>> levels = new HashMap<>();
            walk(root, 0, 1, levels);
            long want = 0;
            for (TreeSet<Long> level : levels.values()) want = Math.max(want, level.last() - level.first() + 1);
            Check.same((long) new Solution().widthOfBinaryTree(root), want, "tree " + t);
        }
        // A chain of 3000 nodes to the right, with two children at its end.
        TreeNode top = new TreeNode(0), node = top;
        for (int i = 0; i < 3000; i++) node = node.right = new TreeNode(0);
        node.left = new TreeNode(0);
        node.right = new TreeNode(0);
        Check.same(new Solution().widthOfBinaryTree(top), 2, "a deep tree");
    }
}
