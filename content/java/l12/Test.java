import java.util.*;

class Test {
    static String word(Random r) {
        StringBuilder b = new StringBuilder();
        for (int i = 1 + r.nextInt(4); i > 0; i--) b.append((char) ('a' + r.nextInt(3)));
        return b.toString();
    }

    public static void main(String[] args) {
        Random r = new Random(12);
        for (int t = 0; t < 600; t++) {
            Template trie = new Template();
            Example counter = new Example();
            List<String> words = new ArrayList<>();
            for (int i = 0; i < 8; i++) {
                String w = word(r), ask = word(r);
                words.add(w);
                trie.insert(w);
                counter.insert(w);
                long begin = words.stream().filter(x -> x.startsWith(ask)).count();
                Template.Node end = trie.walk(ask);
                Check.same(end != null, begin > 0, "a word with " + ask + " in " + words);
                Check.same(end != null && end.word, words.contains(ask), ask + " in " + words);
                Check.same(counter.beginningWith(ask), (int) begin, "words with " + ask + " in " + words);
            }
        }
        Example four = new Example();
        for (String w : new String[] {"car", "card", "cat", "dog"}) four.insert(w);
        Check.same(four.beginningWith("ca"), 3, "ca");
        Check.same(four.beginningWith("cow"), 0, "cow");
    }
}
