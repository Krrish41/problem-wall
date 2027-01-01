import java.util.*;

class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> out = new ArrayList<>();
        walk(0, target, candidates, new ArrayList<>(), out);
        return out;
    }

    private void walk(int from, int left, int[] c, List<Integer> picked,
                      List<List<Integer>> out) {
        if (left == 0) {
            out.add(new ArrayList<>(picked));
            return;
        }
        for (int i = from; i < c.length; i++) {
            if (c[i] > left) continue;
            picked.add(c[i]);
            walk(i, left - c[i], c, picked, out);
            picked.remove(picked.size() - 1);
        }
    }
}
