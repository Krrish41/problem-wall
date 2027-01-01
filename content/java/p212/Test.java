import java.util.*;

class Test {
    // All texts of up to five letters that can be walked from one cell.
    static void spell(char[][] g, int r, int c, String text, Set<String> out) {
        if (r < 0 || c < 0 || r == g.length || c == g[0].length || g[r][c] == '.' || text.length() == 5) return;
        char letter = g[r][c];
        out.add(text + letter);
        g[r][c] = '.';
        for (int[] d : new int[][] {{1, 0}, {-1, 0}, {0, 1}, {0, -1}}) spell(g, r + d[0], c + d[1], text + letter, out);
        g[r][c] = letter;
    }

    public static void main(String[] args) {
        Random r = new Random(212);
        for (int t = 0; t < 400; t++) {
            char[][] g = new char[1 + r.nextInt(3)][1 + r.nextInt(3)];
            for (char[] row : g) for (int i = 0; i < row.length; i++) row[i] = (char) ('a' + r.nextInt(3));
            Set<String> all = new HashSet<>(), words = new HashSet<>();
            for (int y = 0; y < g.length; y++) for (int x = 0; x < g[0].length; x++) spell(g, y, x, "", all);
            while (words.size() < 12) {
                StringBuilder b = new StringBuilder();
                for (int n = 1 + r.nextInt(5); n > 0; n--) b.append((char) ('a' + r.nextInt(3)));
                words.add(b.toString());
            }
            Set<String> want = new TreeSet<>(words);
            want.retainAll(all);
            String before = Arrays.deepToString(g);
            List<String> got = new Solution().findWords(g, words.toArray(new String[0]));
            Check.same(got.size(), want.size(), "no word twice, " + got);
            Check.same(new TreeSet<>(got), want, before + " " + words);
            Check.same(Arrays.deepToString(g), before, "the grid is as before");
        }
    }
}
