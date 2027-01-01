import java.util.*;

class Example {
    // The numbers of each rising diagonal. Along it, r + c stays the same.
    static List<List<Integer>> diagonals(int[][] a) {
        int rows = a.length, columns = a[0].length;
        List<List<Integer>> out = new ArrayList<>();
        for (int i = 0; i < rows + columns - 1; i++) out.add(new ArrayList<>());
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < columns; c++) out.get(r + c).add(a[r][c]);
        }
        return out;
    }
}
