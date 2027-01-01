import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(79);
        for (int t = 0; t < 3000; t++) {
            int rows = 1 + r.nextInt(3), cols = 1 + r.nextInt(3);
            char[][] b = new char[rows][cols];
            for (char[] row : b) for (int i = 0; i < cols; i++) row[i] = (char) ('A' + r.nextInt(2));
            // All words that can be walked, up to 5 letters.
            Set<String> words = new HashSet<>();
            for (int i = 0; i < rows * cols; i++) walk(b, i, 1 << i, "" + b[i / cols][i % cols], words);
            StringBuilder w = new StringBuilder();
            for (int n = 1 + r.nextInt(5); n > 0; n--) w.append((char) ('A' + r.nextInt(2)));
            char[][] before = Arrays.stream(b).map(char[]::clone).toArray(char[][]::new);
            Check.same(new Solution().exist(b, w.toString()), words.contains(w.toString()), w.toString());
            Check.same(b, before, "the board is put back");
        }
    }

    static void walk(char[][] b, int at, int used, String so, Set<String> out) {
        out.add(so);
        if (so.length() == 5) return;
        int cols = b[0].length, r = at / cols, c = at % cols;
        for (int[] n : new int[][] {{r + 1, c}, {r - 1, c}, {r, c + 1}, {r, c - 1}}) {
            if (n[0] < 0 || n[0] >= b.length || n[1] < 0 || n[1] >= cols) continue;
            int next = n[0] * cols + n[1];
            if ((used >> next & 1) == 0) walk(b, next, used | 1 << next, so + b[n[0]][n[1]], out);
        }
    }
}
