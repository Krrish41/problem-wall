class Template {
    private int best;

    int answer(TreeNode root) {
        best = Integer.MIN_VALUE;
        up(root);
        return best;
    }

    // Returns what the parent needs: here the larger sum of the two ways down.
    private int up(TreeNode node) {
        if (node == null) return 0;                 // the answer of an empty node
        int left = up(node.left);                   // first the children
        int right = up(node.right);
        best = Math.max(best, node.val + left + right);     // collected on the side
        return node.val + Math.max(left, right);    // for the parent
    }
}
