class Solution {
    private TreeNode first, second, before;

    public void recoverTree(TreeNode root) {
        first = second = before = null;
        walk(root);
        int x = first.val;
        first.val = second.val;
        second.val = x;
    }

    private void walk(TreeNode node) {
        if (node == null) return;
        walk(node.left);
        if (before != null && before.val > node.val) {
            if (first == null) first = before;
            second = node;
        }
        before = node;
        walk(node.right);
    }
}
