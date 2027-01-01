import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(129);
        for (int t = 0; t < 4000; t++) {
            TreeNode root = Check.tree(r, 1 + r.nextInt(9), 0, 9);
            int want = 0;
            for (List<Integer> path : Check.paths(root)) {
                StringBuilder digits = new StringBuilder();
                for (int digit : path) digits.append(digit);
                want += Integer.parseInt(digits.toString());
            }
            Check.same(new Solution().sumNumbers(root), want, Check.show(Check.paths(root)));
        }
    }
}
