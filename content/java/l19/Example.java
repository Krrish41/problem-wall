import java.util.*;

class Example {
    // The upper one of the levels with the most leaves. The root is level 1.
    static int mostLeaves(TreeNode root) {
        Queue<TreeNode> queue = new ArrayDeque<>(List.of(root));
        int best = 0, most = 0;
        for (int level = 1; !queue.isEmpty(); level++) {
            int leaves = 0;
            for (int open = queue.size(); open > 0; open--) {
                TreeNode node = queue.remove();
                if (node.left == null && node.right == null) leaves++;
                if (node.left != null) queue.add(node.left);
                if (node.right != null) queue.add(node.right);
            }
            if (leaves > most) {
                most = leaves;
                best = level;
            }
        }
        return best;
    }
}
