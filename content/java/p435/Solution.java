import java.util.*;

class Solution {
    public int eraseOverlapIntervals(int[][] intervals) {
        int[][] sorted = intervals.clone();
        Arrays.sort(sorted, Comparator.comparingInt(x -> x[1]));
        int kept = 0, end = Integer.MIN_VALUE;
        for (int[] next : sorted) {
            if (next[0] >= end) {
                kept++;
                end = next[1];
            }
        }
        return intervals.length - kept;
    }
}
