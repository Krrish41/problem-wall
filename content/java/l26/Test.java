import java.util.*;

class Test {
    static long best(int[] a, int used, long now) {
        if (used == (1 << a.length) - 1) return 0;
        long best = Long.MAX_VALUE;
        for (int i = 0; i < a.length; i++) {
            if ((used >> i & 1) == 0) best = Math.min(best, now + best(a, used | 1 << i, now + a[i]));
        }
        return best;
    }

    public static void main(String[] args) {
        Check.same(Example.waiting(new int[] {5, 2, 8, 1}), 12L, "the example");
        Random r = new Random(26);
        for (int t = 0; t < 1000; t++) {
            int[] a = new int[1 + r.nextInt(6)];
            for (int i = 0; i < a.length; i++) a[i] = 1 + r.nextInt(9);
            Check.same(Example.waiting(a), best(a, 0, 0), Arrays.toString(a));
        }
        for (int t = 0; t < 4000; t++) {
            int goal = 1 + r.nextInt(20), range = 1 + r.nextInt(8);
            TreeSet<Integer> places = new TreeSet<>();
            for (int i = r.nextInt(8); i > 0; i--) places.add(1 + r.nextInt(20));
            places.removeIf(p -> p >= goal);
            int[] s = places.stream().mapToInt(x -> x).toArray();
            int want = -1;
            for (int pick = 0; pick < 1 << s.length; pick++) {
                int last = 0;
                boolean ok = true;
                for (int i = 0; i < s.length; i++) {
                    if ((pick >> i & 1) == 0) continue;
                    ok &= s[i] - last <= range;
                    last = s[i];
                }
                ok &= goal - last <= range;
                if (ok && (want < 0 || Integer.bitCount(pick) < want)) want = Integer.bitCount(pick);
            }
            Check.same(Template.fewestStops(s, goal, range), want, Arrays.toString(s) + " goal " + goal + " range " + range);
        }
    }
}
