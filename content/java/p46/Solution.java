import java.util.*;

class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> out = new ArrayList<>();
        walk(nums, new boolean[nums.length], new ArrayList<>(), out);
        return out;
    }

    private void walk(int[] nums, boolean[] used, List<Integer> order,
                      List<List<Integer>> out) {
        if (order.size() == nums.length) {
            out.add(new ArrayList<>(order));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            order.add(nums[i]);
            walk(nums, used, order, out);
            order.remove(order.size() - 1);
            used[i] = false;
        }
    }
}
