import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(733);
        for (int t = 0; t < 3000; t++) {
            int rows = 1 + r.nextInt(5), cols = 1 + r.nextInt(5);
            int[][] g = new int[rows][cols];
            for (int[] row : g) for (int i = 0; i < cols; i++) row[i] = r.nextInt(3);
            int sr = r.nextInt(rows), sc = r.nextInt(cols), color = r.nextInt(3);
            boolean[][] area = new boolean[rows][cols];
            area[sr][sc] = true;
            for (int pass = 0; pass < rows * cols; pass++) {
                for (int y = 0; y < rows; y++) for (int x = 0; x < cols; x++) {
                    if (g[y][x] != g[sr][sc]) continue;
                    area[y][x] |= y > 0 && area[y - 1][x] || x > 0 && area[y][x - 1]
                        || y + 1 < rows && area[y + 1][x] || x + 1 < cols && area[y][x + 1];
                }
            }
            int[][] want = new int[rows][cols];
            for (int y = 0; y < rows; y++) for (int x = 0; x < cols; x++) want[y][x] = area[y][x] ? color : g[y][x];
            int[][] copy = Arrays.stream(g).map(int[]::clone).toArray(int[][]::new);
            Check.same(new Solution().floodFill(copy, sr, sc, color), want, "fill " + t);
        }
    }
}
