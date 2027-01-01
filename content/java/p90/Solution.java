import java.util.*;

class Solution {
    private List<List<Integer>> all;
    private int[] nums;

    public List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums);
        this.nums = nums;
        all = new ArrayList<>();
        choose(0, new ArrayList<>());
        return all;
    }

    private void choose(int from, List<Integer> chosen) {
        all.add(new ArrayList<>(chosen));
        for (int i = from; i < nums.length; i++) {
            if (i > from && nums[i] == nums[i - 1]) continue;
            chosen.add(nums[i]);
            choose(i + 1, chosen);
            chosen.remove(chosen.size() - 1);
        }
    }
}
