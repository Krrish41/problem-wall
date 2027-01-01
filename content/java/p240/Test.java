import java.util.*;

class Test {
    public static void main(String[] args) {
        int[][] example = {{2, 5, 9, 14}, {3, 8, 12, 17}, {6, 10, 15, 21}, {11, 13, 18, 24}};
        Check.same(new Solution().searchMatrix(example, 10), true, "10 in the example");
        Check.same(new Solution().searchMatrix(example, 16), false, "16 in the example");
        Random r = new Random(240);
        for (int t = 0; t < 2000; t++) {
            int rows = 1 + r.nextInt(6), columns = 1 + r.nextInt(6);
            int[][] a = new int[rows][columns];
            Set<Integer> all = new HashSet<>();
            for (int y = 0; y < rows; y++) {
                for (int x = 0; x < columns; x++) {
                    int least = Math.max(y > 0 ? a[y - 1][x] : -9, x > 0 ? a[y][x - 1] : -9);
                    a[y][x] = least + r.nextInt(4);
                    all.add(a[y][x]);
                }
            }
            for (int target = -11; target < 30; target++) {
                Check.same(new Solution().searchMatrix(a, target), all.contains(target), target + " in " + Arrays.deepToString(a));
            }
        }
    }
}
