import java.util.*;

class Solution {
    public int orangesRotting(int[][] grid) {
        int rows = grid.length, cols = grid[0].length, fresh = 0;
        Deque<int[]> queue = new ArrayDeque<>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == 2) queue.add(new int[] {r, c});
                if (grid[r][c] == 1) fresh++;
            }
        }
        int minutes = 0;
        int[][] moves = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (fresh > 0 && !queue.isEmpty()) {
            minutes++;
            for (int left = queue.size(); left > 0; left--) {
                int[] at = queue.poll();
                for (int[] m : moves) {
                    int r = at[0] + m[0], c = at[1] + m[1];
                    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != 1) continue;
                    grid[r][c] = 2;
                    fresh--;
                    queue.add(new int[] {r, c});
                }
            }
        }
        return fresh == 0 ? minutes : -1;
    }
}
