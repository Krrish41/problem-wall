import java.util.*;

class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> out = new ArrayList<>();
        walk(0, nums, new ArrayList<>(), out);
        return out;
    }

    private void walk(int from, int[] nums, List<Integer> set,
                      List<List<Integer>> out) {
        out.add(new ArrayList<>(set));
        for (int i = from; i < nums.length; i++) {
            set.add(nums[i]);
            walk(i + 1, nums, set, out);
            set.remove(set.size() - 1);
        }
    }
}
