import java.util.*;

class Test {
    static Map<String, Boolean> known = new HashMap<>();

    // Plays every possible game: does Alice win from here?
    static boolean alice(int lead, int left, int right, boolean hers) {
        if (left + right == 0) return lead != 0;
        String key = lead + " " + left + " " + right + " " + hers;
        Boolean old = known.get(key);
        if (old != null) return old;
        boolean wins = !hers;
        for (int digit = 0; digit <= 9; digit++) {
            if (left > 0 && alice(lead + digit, left - 1, right, !hers) == hers) wins = hers;
            if (right > 0 && alice(lead - digit, left, right - 1, !hers) == hers) wins = hers;
        }
        known.put(key, wins);
        return wins;
    }

    public static void main(String[] args) {
        Random r = new Random(1927);
        int bob = 0;
        for (int t = 0; t < 20_000; t++) {
            int half = 1 + r.nextInt(5), lead = 0, left = 0, right = 0;
            StringBuilder text = new StringBuilder();
            for (int i = 0; i < 2 * half; i++) {
                if (r.nextBoolean()) {
                    text.append('?');
                    if (i < half) left++;
                    else right++;
                } else {
                    int digit = r.nextInt(10);
                    text.append(digit);
                    lead += i < half ? digit : -digit;
                }
            }
            boolean want = alice(lead, left, right, true);
            if (!want) bob++;
            Check.same(new Solution().sumGame(text.toString()), want, text.toString());
        }
        Check.same(bob > 300, true, "Bob wins often enough");
    }
}
