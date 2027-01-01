import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(new Solution().partitionLabels("abcabdedh"), List.of(5, 3, 1), "the example");
        Random r = new Random(763);
        for (int t = 0; t < 1500; t++) {
            StringBuilder text = new StringBuilder();
            for (int i = 1 + r.nextInt(10); i > 0; i--) text.append((char) ('a' + r.nextInt(6)));
            String s = text.toString();
            List<Integer> best = new ArrayList<>();
            for (int cuts = 0; cuts < 1 << (s.length() - 1); cuts++) {
                List<Integer> sizes = new ArrayList<>();
                boolean fine = true;
                int from = 0;
                for (int i = 1; i <= s.length(); i++) {
                    if (i < s.length() && (cuts >> (i - 1) & 1) == 0) continue;
                    for (char c : s.substring(from, i).toCharArray()) fine &= s.indexOf(c) >= from && s.lastIndexOf(c) < i;
                    sizes.add(i - from);
                    from = i;
                }
                if (fine && sizes.size() > best.size()) best = sizes;
            }
            Check.same(new Solution().partitionLabels(s), best, s);
        }
    }
}
