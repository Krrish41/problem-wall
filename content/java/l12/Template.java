class Template {
    static class Node {
        Node[] next = new Node[26];
        boolean word;                 // a word ends here
    }

    private final Node root = new Node();

    void insert(String word) {
        Node at = root;
        for (char c : word.toCharArray()) {
            if (at.next[c - 'a'] == null) at.next[c - 'a'] = new Node();
            at = at.next[c - 'a'];
        }
        at.word = true;
    }

    // The node where this text ends, or null if no word begins with it.
    Node walk(String text) {
        Node at = root;
        for (char c : text.toCharArray()) {
            at = at.next[c - 'a'];
            if (at == null) return null;
        }
        return at;
    }
}
