import java.util.*;

class Test {
    // Walk like a robot: straight on, and turn right at an edge or a visited cell.
    static List<Integer> walk(int[][] a) {
        int rows = a.length, columns = a[0].length;
        boolean[][] seen = new boolean[rows][columns];
        int[][] steps = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
        List<Integer> out = new ArrayList<>();
        int r = 0, c = 0, way = 0;
        while (true) {
            out.add(a[r][c]);
            seen[r][c] = true;
            if (out.size() == rows * columns) return out;
            int y = r + steps[way][0], x = c + steps[way][1];
            if (y < 0 || y == rows || x < 0 || x == columns || seen[y][x]) way = (way + 1) % 4;
            r += steps[way][0];
            c += steps[way][1];
        }
    }

    public static void main(String[] args) {
        Random r = new Random(54);
        for (int rows = 1; rows <= 8; rows++) {
            for (int columns = 1; columns <= 8; columns++) {
                int[][] a = new int[rows][columns];
                for (int[] row : a) for (int c = 0; c < columns; c++) row[c] = r.nextInt(100);
                Check.same(new Solution().spiralOrder(a), walk(a), Arrays.deepToString(a));
            }
        }
    }
}
