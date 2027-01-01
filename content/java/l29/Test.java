import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(Example.missing(new int[] {4, 1, 6, 2, 5}), 3, "the example");
        Random r = new Random(29);
        for (int t = 0; t < 2000; t++) {
            List<Integer> all = new ArrayList<>();
            for (int i = 1, n = 1 + r.nextInt(20); i <= n; i++) all.add(i);
            Collections.shuffle(all, r);
            int gone = all.remove(0);
            Check.same(Example.missing(all.stream().mapToInt(x -> x).toArray()), gone, all.toString());
        }
        for (int t = 0; t < 20000; t++) {
            int x = t < 10 ? new int[] {0, 1, -1, Integer.MIN_VALUE, Integer.MAX_VALUE, 2, 3, 4, -2, -8}[t] : r.nextInt();
            Check.same(Template.countOnes(x), Integer.bitCount(x), "ones in " + x);
            Check.same(Template.lowest(x), Integer.lowestOneBit(x), "lowest of " + x);
            Check.same(Template.withoutLowest(x), x - Integer.lowestOneBit(x), "without the lowest of " + x);
            int place = r.nextInt(32);
            Check.same(Template.isSet(x, place), String.format("%32s", Integer.toBinaryString(x)).charAt(31 - place) == '1', "bit " + place + " of " + x);
        }
    }
}
