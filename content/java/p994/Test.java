import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(994);
        for (int t = 0; t < 3000; t++) {
            int rows = 1 + r.nextInt(4), cols = 1 + r.nextInt(4);
            int[][] g = new int[rows][cols];
            for (int[] row : g) for (int i = 0; i < cols; i++) row[i] = r.nextInt(3);
            // Minute by minute on a copy.
            int[][] now = Arrays.stream(g).map(int[]::clone).toArray(int[][]::new);
            int minutes = 0;
            while (true) {
                int[][] next = Arrays.stream(now).map(int[]::clone).toArray(int[][]::new);
                boolean changed = false;
                for (int y = 0; y < rows; y++) for (int x = 0; x < cols; x++) {
                    if (now[y][x] != 1) continue;
                    if (y > 0 && now[y - 1][x] == 2 || x > 0 && now[y][x - 1] == 2
                            || y + 1 < rows && now[y + 1][x] == 2 || x + 1 < cols && now[y][x + 1] == 2) {
                        next[y][x] = 2;
                        changed = true;
                    }
                }
                if (!changed) break;
                now = next;
                minutes++;
            }
            boolean left = Arrays.stream(now).anyMatch(row -> Arrays.stream(row).anyMatch(v -> v == 1));
            Check.same(new Solution().orangesRotting(g), left ? -1 : minutes, "grid " + t);
        }
    }
}
