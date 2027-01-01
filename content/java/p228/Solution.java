import java.util.*;

class Solution {
    public List<String> summaryRanges(int[] nums) {
        List<String> out = new ArrayList<>();
        for (int i = 0; i < nums.length; i++) {
            int start = nums[i];
            while (i + 1 < nums.length && nums[i + 1] == nums[i] + 1) i++;
            out.add(start == nums[i] ? "" + start : start + "->" + nums[i]);
        }
        return out;
    }
}
