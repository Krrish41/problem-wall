import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(380);
        for (int t = 0; t < 1000; t++) {
            RandomizedSet set = new RandomizedSet();
            Set<Integer> real = new HashSet<>();
            for (int step = 0; step < 40; step++) {
                int x = r.nextInt(8);
                if (r.nextBoolean()) Check.same(set.insert(x), real.add(x), "insert " + x);
                else Check.same(set.remove(x), real.remove(x), "remove " + x);
                if (!real.isEmpty()) Check.same(real.contains(set.getRandom()), true, "getRandom from " + real);
            }
        }
        // Each of five elements has to come about equally often, also after a removal.
        RandomizedSet set = new RandomizedSet();
        for (int x = 0; x < 6; x++) set.insert(x);
        set.remove(2);
        int[] count = new int[6];
        for (int i = 0; i < 100_000; i++) count[set.getRandom()]++;
        for (int x = 0; x < 6; x++) {
            boolean fine = x == 2 ? count[x] == 0 : count[x] > 19_000 && count[x] < 21_000;
            Check.same(fine, true, x + " came " + count[x] + " times");
        }
    }
}
