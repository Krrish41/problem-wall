import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(257);
        for (int t = 0; t < 2000; t++) {
            TreeNode root = Check.tree(r, 1 + r.nextInt(12), -50, 50);
            List<String> want = new ArrayList<>();
            for (List<Integer> path : Check.paths(root)) {
                StringJoiner j = new StringJoiner("->");
                for (int v : path) j.add(Integer.toString(v));
                want.add(j.toString());
            }
            Check.same(new Solution().binaryTreePaths(root), want, "tree " + t);
        }
    }
}
