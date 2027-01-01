import java.util.*;

class Solution {
    public int[][] merge(int[][] intervals) {
        int[][] sorted = intervals.clone();
        Arrays.sort(sorted, Comparator.comparingInt(x -> x[0]));
        List<int[]> out = new ArrayList<>();
        for (int[] next : sorted) {
            int[] last = out.isEmpty() ? null : out.get(out.size() - 1);
            if (last == null || last[1] < next[0]) out.add(next.clone());
            else last[1] = Math.max(last[1], next[1]);
        }
        return out.toArray(new int[0][]);
    }
}
