import java.util.*;

class Example {
    static int rooms(int[][] meetings) {
        int[][] sorted = meetings.clone();
        Arrays.sort(sorted, Comparator.comparingInt(m -> m[0]));
        PriorityQueue<Integer> ends = new PriorityQueue<>();
        for (int[] m : sorted) {
            if (!ends.isEmpty() && ends.peek() <= m[0]) {
                ends.poll();     // that room is free again
            }
            ends.add(m[1]);
        }
        return ends.size();
    }
}
