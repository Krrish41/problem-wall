import java.util.*;

class Test {
    static char key(char letter) {
        String keys = "22233344455566677778889999";       // the key of each letter from a to z
        return keys.charAt(letter - 'a');
    }

    public static void main(String[] args) {
        Check.same(new Solution().letterCombinations(""), List.of(), "no digits");
        Check.same(new Solution().letterCombinations("38"), List.of("dt", "du", "dv", "et", "eu", "ev", "ft", "fu", "fv"), "38");
        Random r = new Random(17);
        for (int t = 0; t < 300; t++) {
            StringBuilder digits = new StringBuilder();
            for (int i = 1 + r.nextInt(4); i > 0; i--) digits.append((char) ('2' + r.nextInt(8)));
            List<String> got = new Solution().letterCombinations(digits.toString());
            int want = 1;
            for (char d : digits.toString().toCharArray()) want *= d == '7' || d == '9' ? 4 : 3;
            Check.same(got.size(), want, "number of texts for " + digits);
            Check.same(new HashSet<>(got).size(), want, "no text twice for " + digits);
            for (String text : got) {
                StringBuilder back = new StringBuilder();
                for (char c : text.toCharArray()) back.append(key(c));
                Check.same(back.toString(), digits.toString(), text);
            }
        }
    }
}
