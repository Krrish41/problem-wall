import java.util.*;

class Solution {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        List<int[]> out = new ArrayList<>();
        int from = newInterval[0], to = newInterval[1];
        int i = 0, n = intervals.length;
        while (i < n && intervals[i][1] < from) out.add(intervals[i++]);
        while (i < n && intervals[i][0] <= to) {
            from = Math.min(from, intervals[i][0]);
            to = Math.max(to, intervals[i][1]);
            i++;
        }
        out.add(new int[] {from, to});
        while (i < n) out.add(intervals[i++]);
        return out.toArray(new int[0][]);
    }
}
