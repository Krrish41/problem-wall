import java.util.*;

class Test {
    static String word(Random r) {
        StringBuilder b = new StringBuilder();
        for (int i = 1 + r.nextInt(5); i > 0; i--) b.append((char) (r.nextInt(6) == 0 ? 'z' : 'a' + r.nextInt(2)));
        return b.toString();
    }

    public static void main(String[] args) {
        Random r = new Random(208);
        for (int t = 0; t < 800; t++) {
            Trie trie = new Trie();
            Set<String> words = new HashSet<>();
            for (int i = 0; i < 20; i++) {
                String w = word(r);
                if (r.nextInt(3) == 0) {
                    trie.insert(w);
                    words.add(w);
                }
                String ask = word(r);
                Check.same(trie.search(ask), words.contains(ask), "search " + ask + " in " + words);
                Check.same(trie.startsWith(ask), words.stream().anyMatch(x -> x.startsWith(ask)), "startsWith " + ask + " in " + words);
            }
        }
    }
}
