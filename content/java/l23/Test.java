import java.util.*;

class Test {
    static long ways(boolean[][] hole, int r, int c) {
        if (r == hole.length || c == hole[0].length || hole[r][c]) return 0;
        if (r == hole.length - 1 && c == hole[0].length - 1) return 1;
        return ways(hole, r + 1, c) + ways(hole, r, c + 1);
    }

    static int coins(int[][] a, int r, int c) {
        if (r == a.length || c == a[0].length) return 0;
        return a[r][c] + Math.max(coins(a, r + 1, c), coins(a, r, c + 1));
    }

    public static void main(String[] args) {
        boolean[][] example = new boolean[3][4];
        example[1][1] = true;
        Check.same(Example.ways(example), 4L, "the example");
        Random r = new Random(23);
        for (int t = 0; t < 3000; t++) {
            int rows = 1 + r.nextInt(6), columns = 1 + r.nextInt(6);
            boolean[][] hole = new boolean[rows][columns];
            int[][] a = new int[rows][columns];
            for (int y = 0; y < rows; y++) {
                for (int x = 0; x < columns; x++) {
                    hole[y][x] = r.nextInt(5) == 0;
                    a[y][x] = r.nextInt(10);
                }
            }
            Check.same(Example.ways(hole), ways(hole, 0, 0), "ways in " + Arrays.deepToString(hole));
            Check.same(Template.mostCoins(a), coins(a, 0, 0), "coins in " + Arrays.deepToString(a));
        }
    }
}
