import java.util.*;

class Test {
    // The stretches of covered cells, two cells per unit.
    static int[][] stretches(boolean[] covered) {
        List<int[]> out = new ArrayList<>();
        for (int c = 0; c < covered.length - 1; c++) {
            if (!covered[c]) continue;
            int from = c;
            while (covered[c + 1]) c++;
            out.add(new int[] {from / 2, c / 2});
        }
        return out.toArray(new int[0][]);
    }

    static void cover(boolean[] cells, int[] interval) {
        for (int c = 2 * interval[0]; c <= 2 * interval[1]; c++) cells[c] = true;
    }

    public static void main(String[] args) {
        Random r = new Random(57);
        for (int t = 0; t < 5000; t++) {
            boolean[] cells = new boolean[50];
            for (int i = r.nextInt(6); i > 0; i--) {
                int from = r.nextInt(18);
                cover(cells, new int[] {from, from + r.nextInt(4)});
            }
            int[][] list = stretches(cells);
            int from = r.nextInt(18);
            int[] extra = {from, from + r.nextInt(7)};
            cover(cells, extra);
            String what = Arrays.deepToString(list) + " and " + Arrays.toString(extra);
            Check.same(new Solution().insert(list, extra), stretches(cells), what);
        }
    }
}
