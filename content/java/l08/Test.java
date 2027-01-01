import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(8);
        for (int t = 0; t < 2000; t++) {
            char[][] g = new char[1 + r.nextInt(5)][1 + r.nextInt(5)];
            for (char[] row : g) for (int i = 0; i < row.length; i++) row[i] = r.nextInt(4) == 0 ? '#' : '.';
            g[0][0] = '.';
            int[][] d = Template.steps(g, 0, 0), want = new int[g.length][g[0].length];
            for (int[] row : want) Arrays.fill(row, -1);
            want[0][0] = 0;
            // Relax until nothing changes: slow but obviously right.
            for (boolean changed = true; changed;) {
                changed = false;
                for (int y = 0; y < g.length; y++) for (int x = 0; x < g[0].length; x++) {
                    if (g[y][x] == '#') continue;
                    for (int[] n : new int[][] {{y + 1, x}, {y - 1, x}, {y, x + 1}, {y, x - 1}}) {
                        if (n[0] < 0 || n[0] >= g.length || n[1] < 0 || n[1] >= g[0].length || want[n[0]][n[1]] < 0) continue;
                        if (want[y][x] < 0 || want[y][x] > want[n[0]][n[1]] + 1) {
                            want[y][x] = want[n[0]][n[1]] + 1;
                            changed = true;
                        }
                    }
                }
            }
            Check.same(d, want, "distances " + t);
        }
        char[][] g = {"###".toCharArray(), "#..".toCharArray(), "###".toCharArray()};
        Check.same(Example.exit(g, 1, 1), 1, "one step out");
    }
}
