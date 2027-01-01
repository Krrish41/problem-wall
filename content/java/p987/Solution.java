import java.util.*;

class Solution {
    public List<List<Integer>> verticalTraversal(TreeNode root) {
        List<int[]> nodes = new ArrayList<>();
        walk(root, 0, 0, nodes);
        nodes.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0])
            : a[1] != b[1] ? Integer.compare(a[1], b[1])
            : Integer.compare(a[2], b[2]));
        List<List<Integer>> out = new ArrayList<>();
        for (int i = 0; i < nodes.size(); i++) {
            if (i == 0 || nodes.get(i)[0] != nodes.get(i - 1)[0]) out.add(new ArrayList<>());
            out.get(out.size() - 1).add(nodes.get(i)[2]);
        }
        return out;
    }

    private void walk(TreeNode node, int column, int row, List<int[]> nodes) {
        if (node == null) return;
        nodes.add(new int[] {column, row, node.val});
        walk(node.left, column - 1, row + 1, nodes);
        walk(node.right, column + 1, row + 1, nodes);
    }
}
