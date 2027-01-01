import java.util.*;

class Test {
    public static void main(String[] args) {
        int[][] example = {{4, 1, 7}, {3, 8, 2}, {9, 5, 6}};
        new Solution().rotate(example);
        Check.same(example, new int[][] {{9, 3, 4}, {5, 8, 1}, {6, 2, 7}}, "the example");
        Random r = new Random(48);
        for (int t = 0; t < 2000; t++) {
            int n = 1 + r.nextInt(7);
            int[][] a = new int[n][n], want = new int[n][n];
            for (int y = 0; y < n; y++) {
                for (int x = 0; x < n; x++) {
                    a[y][x] = r.nextInt(100);
                    want[x][n - 1 - y] = a[y][x];
                }
            }
            String text = Arrays.deepToString(a);
            new Solution().rotate(a);
            Check.same(a, want, text);
        }
    }
}
