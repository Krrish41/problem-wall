import java.util.*;

class Template {
    // Steps from (r, c) to every open cell; -1 where it can't get. '#' is a wall.
    static int[][] steps(char[][] g, int r, int c) {
        int rows = g.length, cols = g[0].length;
        int[][] dist = new int[rows][cols];
        for (int[] row : dist) Arrays.fill(row, -1);
        Deque<int[]> queue = new ArrayDeque<>();
        dist[r][c] = 0;
        queue.add(new int[] {r, c});
        int[][] moves = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!queue.isEmpty()) {
            int[] at = queue.poll();
            for (int[] m : moves) {
                int y = at[0] + m[0], x = at[1] + m[1];
                if (y < 0 || y >= rows || x < 0 || x >= cols) continue;
                if (g[y][x] == '#' || dist[y][x] >= 0) continue;
                dist[y][x] = dist[at[0]][at[1]] + 1;    // mark on entry
                queue.add(new int[] {y, x});
            }
        }
        return dist;
    }
}
