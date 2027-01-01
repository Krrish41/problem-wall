import java.util.*;

class Template {
    // The values of a search tree in rising order, without recursion.
    static List<Integer> inOrder(TreeNode root) {
        List<Integer> out = new ArrayList<>();
        Deque<TreeNode> open = new ArrayDeque<>();
        TreeNode node = root;
        while (node != null || !open.isEmpty()) {
            while (node != null) {          // go left as far as possible
                open.push(node);
                node = node.left;
            }
            node = open.pop();
            out.add(node.val);              // here a node gets its turn
            node = node.right;
        }
        return out;
    }
}
