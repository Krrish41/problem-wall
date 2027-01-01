class Trie {
    private final Trie[] next = new Trie[26];
    private boolean word;

    public void insert(String word) {
        Trie at = this;
        for (char c : word.toCharArray()) {
            int i = c - 'a';
            if (at.next[i] == null) at.next[i] = new Trie();
            at = at.next[i];
        }
        at.word = true;
    }

    public boolean search(String word) {
        Trie end = walk(word);
        return end != null && end.word;
    }

    public boolean startsWith(String prefix) {
        return walk(prefix) != null;
    }

    private Trie walk(String text) {
        Trie at = this;
        for (char c : text.toCharArray()) {
            at = at.next[c - 'a'];
            if (at == null) return null;
        }
        return at;
    }
}
