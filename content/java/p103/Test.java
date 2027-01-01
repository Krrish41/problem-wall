import java.util.*;

class Test {
    static void walk(TreeNode node, int depth, List<List<Integer>> values) {
        if (node == null) return;
        if (depth == values.size()) values.add(new ArrayList<>());
        values.get(depth).add(node.val);
        walk(node.left, depth + 1, values);
        walk(node.right, depth + 1, values);
    }

    public static void main(String[] args) {
        Random r = new Random(103);
        for (int t = 0; t < 4000; t++) {
            TreeNode root = Check.tree(r, r.nextInt(16), -9, 9);
            List<List<Integer>> want = new ArrayList<>();
            walk(root, 0, want);
            for (int i = 1; i < want.size(); i += 2) Collections.reverse(want.get(i));
            Check.same(new Solution().zigzagLevelOrder(root), want, "tree " + t);
        }
    }
}
