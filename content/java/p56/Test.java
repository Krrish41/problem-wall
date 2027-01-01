import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(56);
        for (int t = 0; t < 4000; t++) {
            int[][] a = new int[1 + r.nextInt(6)][];
            // Two cells per unit, so that 1 to 2 and 3 to 4 keep a gap.
            boolean[] covered = new boolean[42];
            for (int i = 0; i < a.length; i++) {
                int from = r.nextInt(14);
                a[i] = new int[] {from, from + r.nextInt(6)};
                for (int c = 2 * a[i][0]; c <= 2 * a[i][1]; c++) covered[c] = true;
            }
            List<int[]> want = new ArrayList<>();
            for (int c = 0; c < 41; c++) {
                if (!covered[c]) continue;
                int from = c;
                while (covered[c + 1]) c++;
                want.add(new int[] {from / 2, c / 2});
            }
            String input = Arrays.deepToString(a);
            Check.same(new Solution().merge(a), want.toArray(new int[0][]), input);
            Check.same(Arrays.deepToString(a), input, "the input stays as it is");
        }
    }
}
