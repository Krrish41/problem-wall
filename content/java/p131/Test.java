import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(131);
        for (int t = 0; t < 800; t++) {
            StringBuilder text = new StringBuilder();
            for (int i = 1 + r.nextInt(8); i > 0; i--) text.append((char) ('a' + r.nextInt(2)));
            String s = text.toString();
            Set<List<String>> want = new HashSet<>();
            for (int cuts = 0; cuts < 1 << (s.length() - 1); cuts++) {
                List<String> pieces = new ArrayList<>();
                int from = 0;
                for (int i = 1; i <= s.length(); i++) {
                    if (i == s.length() || (cuts >> (i - 1) & 1) == 1) {
                        pieces.add(s.substring(from, i));
                        from = i;
                    }
                }
                boolean all = true;
                for (String p : pieces) all &= new StringBuilder(p).reverse().toString().equals(p);
                if (all) want.add(pieces);
            }
            List<List<String>> got = new Solution().partition(s);
            Check.same(got.size(), want.size(), "number of ways for " + s);
            Check.same(new HashSet<>(got), want, s);
        }
    }
}
