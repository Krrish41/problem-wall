import java.util.*;

class Solution {
    public List<List<Integer>> generate(int numRows) {
        List<List<Integer>> rows = new ArrayList<>();
        for (int r = 0; r < numRows; r++) {
            List<Integer> above = r == 0 ? List.of() : rows.get(r - 1);
            List<Integer> row = new ArrayList<>();
            for (int c = 0; c <= r; c++) {
                boolean edge = c == 0 || c == r;
                row.add(edge ? 1 : above.get(c - 1) + above.get(c));
            }
            rows.add(row);
        }
        return rows;
    }
}
