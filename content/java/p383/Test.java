import java.util.*;

class Test {
    static String word(Random r, int length) {
        StringBuilder s = new StringBuilder();
        for (int i = 0; i < length; i++) s.append("abz".charAt(r.nextInt(3)));
        return s.toString();
    }

    public static void main(String[] args) {
        Random r = new Random(383);
        for (int t = 0; t < 5000; t++) {
            String note = word(r, 1 + r.nextInt(5)), magazine = word(r, 1 + r.nextInt(8));
            // Cut the letters out one by one.
            boolean want = true;
            StringBuilder rest = new StringBuilder(magazine);
            for (char c : note.toCharArray()) {
                int at = rest.indexOf(String.valueOf(c));
                if (at < 0) want = false;
                else rest.deleteCharAt(at);
            }
            Check.same(new Solution().canConstruct(note, magazine), want, note + " from " + magazine);
        }
    }
}
