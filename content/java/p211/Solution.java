class WordDictionary {
    private final WordDictionary[] next = new WordDictionary[26];
    private boolean word;

    public void addWord(String word) {
        WordDictionary at = this;
        for (char c : word.toCharArray()) {
            int i = c - 'a';
            if (at.next[i] == null) at.next[i] = new WordDictionary();
            at = at.next[i];
        }
        at.word = true;
    }

    public boolean search(String word) {
        return find(this, word, 0);
    }

    private static boolean find(WordDictionary at, String word, int i) {
        if (at == null) return false;
        if (i == word.length()) return at.word;
        char c = word.charAt(i);
        if (c != '.') return find(at.next[c - 'a'], word, i + 1);
        for (WordDictionary child : at.next) {
            if (find(child, word, i + 1)) return true;
        }
        return false;
    }
}
