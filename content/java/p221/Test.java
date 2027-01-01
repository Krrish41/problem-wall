import java.util.*;

class Test {
    static boolean full(char[][] a, int r, int c, int size) {
        if (r + size > a.length || c + size > a[0].length) return false;
        for (int y = r; y < r + size; y++) for (int x = c; x < c + size; x++) if (a[y][x] == '0') return false;
        return true;
    }

    public static void main(String[] args) {
        Random r = new Random(221);
        for (int t = 0; t < 4000; t++) {
            char[][] a = new char[1 + r.nextInt(6)][1 + r.nextInt(6)];
            int many = 2 + r.nextInt(8);
            for (char[] row : a) for (int c = 0; c < row.length; c++) row[c] = r.nextInt(many) == 0 ? '0' : '1';
            int want = 0;
            for (int size = 1; size <= 6; size++) {
                for (int y = 0; y < a.length; y++) for (int x = 0; x < a[0].length; x++) if (full(a, y, x, size)) want = size * size;
            }
            Check.same(new Solution().maximalSquare(a), want, Arrays.deepToString(a));
        }
    }
}
