import java.util.*;

class Solution {
    public int ladderLength(String beginWord, String endWord,
                            List<String> wordList) {
        Set<String> unused = new HashSet<>(wordList);
        Queue<String> queue = new ArrayDeque<>();
        queue.add(beginWord);
        for (int length = 1; !queue.isEmpty(); length++) {
            for (int open = queue.size(); open > 0; open--) {
                String word = queue.remove();
                if (word.equals(endWord)) return length;
                char[] letters = word.toCharArray();
                for (int i = 0; i < letters.length; i++) {
                    char old = letters[i];
                    for (char c = 'a'; c <= 'z'; c++) {
                        letters[i] = c;
                        String next = new String(letters);
                        if (unused.remove(next)) queue.add(next);
                    }
                    letters[i] = old;
                }
            }
        }
        return 0;
    }
}
