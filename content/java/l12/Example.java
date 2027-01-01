class Example {
    private final Example[] next = new Example[26];
    private int words;                // how many words pass through

    void insert(String word) {
        Example at = this;
        for (char c : word.toCharArray()) {
            if (at.next[c - 'a'] == null) at.next[c - 'a'] = new Example();
            at = at.next[c - 'a'];
            at.words++;
        }
    }

    int beginningWith(String start) {
        Example at = this;
        for (char c : start.toCharArray()) {
            at = at.next[c - 'a'];
            if (at == null) return 0;
        }
        return at.words;
    }
}
