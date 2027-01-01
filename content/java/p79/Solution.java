class Solution {
    public boolean exist(char[][] board, String word) {
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                if (find(board, r, c, word, 0)) return true;
            }
        }
        return false;
    }

    private boolean find(char[][] b, int r, int c, String word, int i) {
        if (i == word.length()) return true;
        if (r < 0 || r >= b.length || c < 0 || c >= b[0].length) return false;
        if (b[r][c] != word.charAt(i)) return false;
        char letter = b[r][c];
        b[r][c] = '#';                      // on the path
        boolean found = find(b, r + 1, c, word, i + 1)
            || find(b, r - 1, c, word, i + 1)
            || find(b, r, c + 1, word, i + 1)
            || find(b, r, c - 1, word, i + 1);
        b[r][c] = letter;                   // take it back
        return found;
    }
}
