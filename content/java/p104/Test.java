import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(104);
        for (int t = 0; t < 3000; t++) {
            TreeNode root = Check.tree(r, r.nextInt(14), -9, 9);
            int want = 0;
            for (List<Integer> path : Check.paths(root)) want = Math.max(want, path.size());
            Check.same(new Solution().maxDepth(root), want, "tree " + t);
        }
    }
}
