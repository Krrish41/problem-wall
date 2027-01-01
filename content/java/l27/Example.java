import java.util.*;

class Example {
    // Writes the numbers of several sorted lists in order.
    static List<Integer> merged(int[][] lists) {
        // Each entry: the number, its list, its place in that list.
        Queue<int[]> fronts =
                new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        for (int i = 0; i < lists.length; i++) {
            if (lists[i].length > 0) fronts.add(new int[] {lists[i][0], i, 0});
        }
        List<Integer> out = new ArrayList<>();
        while (!fronts.isEmpty()) {
            int[] next = fronts.poll();
            out.add(next[0]);
            int from = next[1], place = next[2] + 1;
            if (place < lists[from].length) {
                fronts.add(new int[] {lists[from][place], from, place});
            }
        }
        return out;
    }
}
