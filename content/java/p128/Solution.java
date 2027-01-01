import java.util.*;

class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> all = new HashSet<>();
        for (int x : nums) all.add(x);
        int best = 0;
        for (int x : all) {
            if (all.contains(x - 1)) continue;      // not the start of a run
            int end = x;
            while (all.contains(end + 1)) end++;
            best = Math.max(best, end - x + 1);
        }
        return best;
    }
}
