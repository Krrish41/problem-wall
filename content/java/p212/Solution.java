import java.util.*;

class Solution {
    private static class Node {
        Node[] next = new Node[26];
        String word;                       // the word that ends here
    }

    public List<String> findWords(char[][] board, String[] words) {
        Node root = new Node();
        for (String w : words) {
            Node at = root;
            for (char c : w.toCharArray()) {
                if (at.next[c - 'a'] == null) at.next[c - 'a'] = new Node();
                at = at.next[c - 'a'];
            }
            at.word = w;
        }
        List<String> found = new ArrayList<>();
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                walk(board, r, c, root, found);
            }
        }
        return found;
    }

    private void walk(char[][] board, int r, int c, Node from, List<String> found) {
        if (r < 0 || r == board.length || c < 0 || c == board[0].length) return;
        char letter = board[r][c];
        if (letter == '#' || from.next[letter - 'a'] == null) return;
        Node at = from.next[letter - 'a'];
        if (at.word != null) {
            found.add(at.word);
            at.word = null;                    // report it only once
        }
        board[r][c] = '#';
        walk(board, r + 1, c, at, found);
        walk(board, r - 1, c, at, found);
        walk(board, r, c + 1, at, found);
        walk(board, r, c - 1, at, found);
        board[r][c] = letter;
    }
}
