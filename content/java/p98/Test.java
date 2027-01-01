import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(98);
        int valid = 0;
        for (int t = 0; t < 6000; t++) {
            TreeNode root = Check.tree(r, 1 + r.nextInt(5), 0, 7);
            List<Integer> order = new ArrayList<>();
            walk(root, order);
            boolean want = true;
            for (int i = 1; i < order.size(); i++) want &= order.get(i - 1) < order.get(i);
            if (want) valid++;
            Check.same(new Solution().isValidBST(root), want, "in order " + order);
        }
        Check.same(valid > 100, true, "enough valid trees were tried");
        Check.same(new Solution().isValidBST(new TreeNode(Integer.MAX_VALUE)), true, "largest int");
    }

    static void walk(TreeNode n, List<Integer> out) {
        if (n == null) return;
        walk(n.left, out);
        out.add(n.val);
        walk(n.right, out);
    }
}
