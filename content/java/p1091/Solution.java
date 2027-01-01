import java.util.*;

class Solution {
    public int shortestPathBinaryMatrix(int[][] grid) {
        int n = grid.length;
        if (grid[0][0] == 1) return -1;
        Queue<int[]> queue = new ArrayDeque<>();
        queue.add(new int[] {0, 0});
        grid[0][0] = 1;                     // 1 now also means visited
        for (int length = 1; !queue.isEmpty(); length++) {
            for (int open = queue.size(); open > 0; open--) {
                int[] cell = queue.remove();
                int r = cell[0], c = cell[1];
                if (r == n - 1 && c == n - 1) return length;
                for (int y = Math.max(0, r - 1); y <= Math.min(n - 1, r + 1); y++) {
                    int last = Math.min(n - 1, c + 1);
                    for (int x = Math.max(0, c - 1); x <= last; x++) {
                        if (grid[y][x] == 1) continue;
                        grid[y][x] = 1;
                        queue.add(new int[] {y, x});
                    }
                }
            }
        }
        return -1;
    }
}
