import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(987);
        for (int t = 0; t < 2000; t++) {
            TreeNode root = Check.tree(r, 1 + r.nextInt(12), 0, 6);
            // Every column from far left to far right, every row, sorted.
            List<List<Integer>> want = new ArrayList<>();
            for (int column = -12; column <= 12; column++) {
                List<Integer> all = new ArrayList<>();
                for (int row = 0; row < 12; row++) {
                    List<Integer> here = new ArrayList<>();
                    pick(root, 0, 0, column, row, here);
                    Collections.sort(here);
                    all.addAll(here);
                }
                if (!all.isEmpty()) want.add(all);
            }
            Check.same(new Solution().verticalTraversal(root), want, "tree " + t);
        }
    }

    static void pick(TreeNode n, int c, int r, int column, int row, List<Integer> out) {
        if (n == null) return;
        if (c == column && r == row) out.add(n.val);
        pick(n.left, c - 1, r + 1, column, row, out);
        pick(n.right, c + 1, r + 1, column, row, out);
    }
}
