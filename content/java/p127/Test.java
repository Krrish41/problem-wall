import java.util.*;

class Test {
    static boolean near(String a, String b) {
        int different = 0;
        for (int i = 0; i < a.length(); i++) if (a.charAt(i) != b.charAt(i)) different++;
        return different == 1;
    }

    public static void main(String[] args) {
        List<String> words = List.of("cord", "gold", "card", "word", "ward", "warm");
        Check.same(new Solution().ladderLength("cold", "warm", words), 5, "the picture");
        Random r = new Random(127);
        for (int t = 0; t < 2500; t++) {
            TreeSet<String> all = new TreeSet<>();
            while (all.size() < 12) {
                StringBuilder s = new StringBuilder();
                for (int i = 0; i < 3; i++) s.append("abcz".charAt(r.nextInt(4)));
                all.add(s.toString());
            }
            List<String> list = new ArrayList<>(all);
            Collections.shuffle(list, r);
            String from = list.get(0), to = list.get(1);
            List<String> given = list.subList(r.nextInt(3), 12);    // sometimes without an end
            // Improve all distances until nothing changes.
            Map<String, Integer> length = new HashMap<>();
            length.put(from, 1);
            for (boolean changed = true; changed; ) {
                changed = false;
                for (String a : list) {
                    for (String b : given) {
                        if (!length.containsKey(a) || !near(a, b)) continue;
                        int now = length.get(a) + 1;
                        if (now < length.getOrDefault(b, 99)) {
                            length.put(b, now);
                            changed = true;
                        }
                    }
                }
            }
            int want = length.getOrDefault(to, 0);
            Check.same(new Solution().ladderLength(from, to, given), want, from + " to " + to + " in " + given);
        }
    }
}
