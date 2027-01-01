import java.util.*;

class Solution {
    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> open = new ArrayDeque<>();
        TreeNode node = root;
        while (true) {
            while (node != null) {
                open.push(node);
                node = node.left;
            }
            node = open.pop();
            if (--k == 0) return node.val;
            node = node.right;
        }
    }
}
