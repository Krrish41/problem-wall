import java.util.*;

class Test {
    static Map<TreeNode, TreeNode> parent;

    static void walk(TreeNode node, TreeNode up) {
        if (node == null) return;
        parent.put(node, up);
        walk(node.left, node);
        walk(node.right, node);
    }

    public static void main(String[] args) {
        Random r = new Random(236);
        for (int t = 0; t < 4000; t++) {
            TreeNode root = Check.tree(r, 2 + r.nextInt(12), 0, 99);
            parent = new HashMap<>();
            walk(root, null);
            List<TreeNode> all = new ArrayList<>(parent.keySet());
            Collections.shuffle(all, r);
            TreeNode p = all.get(0), q = all.get(1);
            Set<TreeNode> above = new HashSet<>();
            for (TreeNode at = p; at != null; at = parent.get(at)) above.add(at);
            TreeNode want = q;
            while (!above.contains(want)) want = parent.get(want);
            if (new Solution().lowestCommonAncestor(root, p, q) != want) throw new AssertionError("tree " + t);
        }
    }
}
