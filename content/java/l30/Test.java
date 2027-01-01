import java.util.*;

class Test {
    public static void main(String[] args) {
        int[][] example = {{4, 7, 1, 8}, {2, 9, 5, 3}, {6, 1, 8, 2}};
        Check.same(Example.diagonals(example).toString(), "[[4], [7, 2], [1, 9, 6], [8, 5, 1], [3, 8], [2]]", "the example");
        Random r = new Random(30);
        for (int t = 0; t < 2000; t++) {
            int rows = 1 + r.nextInt(6), columns = 1 + r.nextInt(6);
            int[][] a = new int[rows][columns];
            for (int[] row : a) for (int c = 0; c < columns; c++) row[c] = r.nextInt(20);
            List<List<Integer>> want = new ArrayList<>();
            for (int start = 0; start < rows + columns - 1; start++) {
                // Begin at the upper end: in the first row, later in the last column.
                int y = Math.max(0, start - columns + 1), x = Math.min(start, columns - 1);
                List<Integer> line = new ArrayList<>();
                while (y < rows && x >= 0) line.add(a[y++][x--]);
                want.add(line);
            }
            Check.same(Example.diagonals(a), want, "diagonals of " + Arrays.deepToString(a));

            // The ring of a cell is its distance to the nearest edge.
            int[] sums = new int[(Math.min(rows, columns) + 1) / 2];
            for (int y = 0; y < rows; y++) for (int x = 0; x < columns; x++) {
                sums[Math.min(Math.min(y, rows - 1 - y), Math.min(x, columns - 1 - x))] += a[y][x];
            }
            int[] got = Template.ringSums(a).stream().mapToInt(x -> x).toArray();
            Check.same(got, sums, "rings of " + Arrays.deepToString(a));
        }
    }
}
