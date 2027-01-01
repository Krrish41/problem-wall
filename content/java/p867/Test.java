import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(new Solution().transpose(new int[][] {{3, 8, 5}, {1, 9, 4}}), new int[][] {{3, 1}, {8, 9}, {5, 4}}, "the example");
        Random r = new Random(867);
        for (int t = 0; t < 2000; t++) {
            int[][] a = new int[1 + r.nextInt(6)][1 + r.nextInt(6)];
            for (int[] row : a) for (int c = 0; c < row.length; c++) row[c] = r.nextInt(50);
            int[][] got = new Solution().transpose(a);
            String text = Arrays.deepToString(a);
            Check.same(got.length, a[0].length, "rows of the result for " + text);
            for (int c = 0; c < got.length; c++) {
                int column = c;
                Check.same(got[c], Arrays.stream(a).mapToInt(row -> row[column]).toArray(), "column " + c + " of " + text);
            }
        }
    }
}
