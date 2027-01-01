import java.util.*;

class Solution {
    public int widthOfBinaryTree(TreeNode root) {
        Queue<TreeNode> queue = new ArrayDeque<>();
        Queue<Integer> places = new ArrayDeque<>();
        queue.add(root);
        places.add(0);
        int best = 0;
        while (!queue.isEmpty()) {
            int first = places.peek(), last = first;
            for (int open = queue.size(); open > 0; open--) {
                TreeNode node = queue.remove();
                last = places.remove();
                int place = last - first;           // each level starts with 0
                if (node.left != null) {
                    queue.add(node.left);
                    places.add(2 * place);
                }
                if (node.right != null) {
                    queue.add(node.right);
                    places.add(2 * place + 1);
                }
            }
            best = Math.max(best, last - first + 1);
        }
        return best;
    }
}
