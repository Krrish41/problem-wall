import java.util.*;

class Test {
    // The other way: right before left, and the first node of every depth.
    static void look(TreeNode node, int depth, List<Integer> seen) {
        if (node == null) return;
        if (depth == seen.size()) seen.add(node.val);
        look(node.right, depth + 1, seen);
        look(node.left, depth + 1, seen);
    }

    public static void main(String[] args) {
        Random r = new Random(199);
        for (int t = 0; t < 4000; t++) {
            TreeNode root = Check.tree(r, r.nextInt(14), -9, 9);
            List<Integer> want = new ArrayList<>();
            look(root, 0, want);
            Check.same(new Solution().rightSideView(root), want, "tree " + t);
        }
    }
}
