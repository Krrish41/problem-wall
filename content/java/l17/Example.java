class Example {
    // The smallest value that is larger than x, or null.
    static Integer nextLarger(TreeNode root, int x) {
        Integer best = null;
        while (root != null) {
            if (root.val > x) {
                best = root.val;            // it fits, a smaller one may follow
                root = root.left;
            } else {
                root = root.right;          // the left side is too small as well
            }
        }
        return best;
    }
}
