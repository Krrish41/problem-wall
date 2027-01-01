class Example {
    private int best;

    int largestSubtree(TreeNode root) {
        best = Integer.MIN_VALUE;
        sum(root);
        return best;
    }

    // The sum of this node and everything below it.
    private int sum(TreeNode node) {
        if (node == null) return 0;
        int all = node.val + sum(node.left) + sum(node.right);
        best = Math.max(best, all);
        return all;
    }
}
