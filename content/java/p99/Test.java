import java.util.*;

class Test {
    static List<TreeNode> nodes = new ArrayList<>();

    static void inOrder(TreeNode node) {
        if (node == null) return;
        inOrder(node.left);
        nodes.add(node);
        inOrder(node.right);
    }

    public static void main(String[] args) {
        Random r = new Random(99);
        for (int t = 0; t < 5000; t++) {
            TreeNode root = Check.tree(r, 2 + r.nextInt(9), 0, 0);
            nodes.clear();
            inOrder(root);
            int n = nodes.size(), a = r.nextInt(n), b = (a + 1 + r.nextInt(n - 1)) % n;
            int[] want = new int[n];
            for (int i = 0, x = -20; i < n; i++) nodes.get(i).val = want[i] = x += 1 + r.nextInt(4);
            nodes.get(a).val = want[b];
            nodes.get(b).val = want[a];
            new Solution().recoverTree(root);
            int[] got = nodes.stream().mapToInt(node -> node.val).toArray();
            Check.same(got, want, "places " + a + " and " + b + " of " + n);
        }
    }
}
