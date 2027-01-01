import java.util.*;

class Test {
    // With depth-first search: the values and the leaves of every level.
    static void walk(TreeNode node, int depth, List<List<Integer>> values, int[] leaves) {
        if (node == null) return;
        if (depth == values.size()) values.add(new ArrayList<>());
        values.get(depth).add(node.val);
        if (node.left == null && node.right == null) leaves[depth]++;
        walk(node.left, depth + 1, values, leaves);
        walk(node.right, depth + 1, values, leaves);
    }

    public static void main(String[] args) {
        TreeNode three = new TreeNode(3, new TreeNode(4), null);
        TreeNode eight = new TreeNode(8, new TreeNode(1), new TreeNode(5, new TreeNode(9), null));
        Check.same(Example.mostLeaves(new TreeNode(6, three, eight)), 3, "the example");
        Random r = new Random(19);
        for (int t = 0; t < 4000; t++) {
            TreeNode root = Check.tree(r, 1 + r.nextInt(14), -9, 9);
            List<List<Integer>> values = new ArrayList<>();
            int[] leaves = new int[20];
            walk(root, 0, values, leaves);
            int want = 0;
            for (int i = 0; i < 20; i++) if (leaves[i] > leaves[want]) want = i;
            Check.same(Template.levels(root), values, "levels of tree " + t);
            Check.same(Example.mostLeaves(root), want + 1, "most leaves in tree " + t);
        }
    }
}
