import java.util.*;

class Test {
    static String word(Random r, int length, String letters) {
        StringBuilder s = new StringBuilder();
        for (int i = 0; i < length; i++) s.append(letters.charAt(r.nextInt(letters.length())));
        return s.toString();
    }

    static String sorted(String s) {
        char[] letters = s.toCharArray();
        Arrays.sort(letters);
        return new String(letters);
    }

    public static void main(String[] args) {
        Check.same(new Solution().findAnagrams("tastats", "sat"), List.of(0, 1, 2, 4), "the picture");
        Random r = new Random(438);
        for (int t = 0; t < 6000; t++) {
            String s = word(r, 1 + r.nextInt(14), "abz"), p = word(r, 1 + r.nextInt(4), "ab");
            List<Integer> want = new ArrayList<>();
            for (int i = 0; i + p.length() <= s.length(); i++) {
                if (sorted(s.substring(i, i + p.length())).equals(sorted(p))) want.add(i);
            }
            Check.same(new Solution().findAnagrams(s, p), want, p + " in " + s);
        }
    }
}
