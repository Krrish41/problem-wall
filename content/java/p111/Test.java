import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(111);
        for (int t = 0; t < 4000; t++) {
            TreeNode root = Check.tree(r, r.nextInt(14), -9, 9);
            int want = root == null ? 0 : 99;
            for (List<Integer> path : Check.paths(root)) want = Math.min(want, path.size());
            Check.same(new Solution().minDepth(root), want, "tree " + t);
        }
    }
}
