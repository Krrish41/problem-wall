import java.util.*;

class Solution {
    public int minimumEffortPath(int[][] heights) {
        int rows = heights.length, columns = heights[0].length;
        int[][] effort = new int[rows][columns];
        for (int[] row : effort) Arrays.fill(row, Integer.MAX_VALUE);
        effort[0][0] = 0;
        PriorityQueue<int[]> queue =                // {effort, row, column}
            new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        queue.add(new int[] {0, 0, 0});
        int[][] steps = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
        while (true) {
            int[] now = queue.remove();
            int r = now[1], c = now[2];
            if (r == rows - 1 && c == columns - 1) return now[0];
            if (now[0] > effort[r][c]) continue;    // an old entry
            for (int[] step : steps) {
                int y = r + step[0], x = c + step[1];
                if (y < 0 || x < 0 || y == rows || x == columns) continue;
                int climb = Math.abs(heights[y][x] - heights[r][c]);
                int next = Math.max(now[0], climb);
                if (next >= effort[y][x]) continue;
                effort[y][x] = next;
                queue.add(new int[] {next, y, x});
            }
        }
    }
}
