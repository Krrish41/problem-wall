import java.util.*;

class Solution {
    public List<String> binaryTreePaths(TreeNode root) {
        List<String> out = new ArrayList<>();
        walk(root, new StringBuilder(), out);
        return out;
    }

    private void walk(TreeNode node, StringBuilder path, List<String> out) {
        if (node == null) return;
        int length = path.length();
        path.append(node.val);
        if (node.left == null && node.right == null) {
            out.add(path.toString());
        } else {
            path.append("->");
            walk(node.left, path, out);
            walk(node.right, path, out);
        }
        path.setLength(length);     // take it back
    }
}
