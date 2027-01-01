import java.util.*;

class Test {
    static void walk(TreeNode node, int depth, List<List<Integer>> values) {
        if (node == null) return;
        if (depth == values.size()) values.add(new ArrayList<>());
        values.get(depth).add(node.val);
        walk(node.left, depth + 1, values);
        walk(node.right, depth + 1, values);
    }

    public static void main(String[] args) {
        int top = Integer.MAX_VALUE;
        TreeNode large = new TreeNode(1, new TreeNode(top), new TreeNode(top));
        Check.same(new Solution().averageOfLevels(large), List.of(1.0, (double) top), "values at the limit");
        Random r = new Random(637);
        for (int t = 0; t < 3000; t++) {
            TreeNode root = Check.tree(r, 1 + r.nextInt(14), -9, 9);
            List<List<Integer>> values = new ArrayList<>();
            walk(root, 0, values);
            List<Double> want = new ArrayList<>();
            for (List<Integer> level : values) want.add(level.stream().mapToInt(x -> x).sum() / (double) level.size());
            List<Double> got = new Solution().averageOfLevels(root);
            Check.same(got.size(), want.size(), "levels");
            for (int i = 0; i < want.size(); i++) Check.same(Math.abs(got.get(i) - want.get(i)) < 1e-9, true, "level " + i);
        }
    }
}
