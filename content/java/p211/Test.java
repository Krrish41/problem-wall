import java.util.*;

class Test {
    static String word(Random r, int dots) {
        StringBuilder b = new StringBuilder();
        for (int i = 1 + r.nextInt(4); i > 0; i--) b.append((char) (r.nextInt(100) < dots ? '.' : 'a' + r.nextInt(3)));
        return b.toString();
    }

    public static void main(String[] args) {
        Random r = new Random(211);
        for (int t = 0; t < 800; t++) {
            WordDictionary words = new WordDictionary();
            List<String> plain = new ArrayList<>();
            for (int i = 0; i < 20; i++) {
                if (r.nextInt(3) == 0) {
                    String w = word(r, 0);
                    words.addWord(w);
                    plain.add(w);
                }
                String ask = word(r, 40);
                Check.same(words.search(ask), plain.stream().anyMatch(w -> w.matches(ask)), ask + " in " + plain);
            }
        }
    }
}
