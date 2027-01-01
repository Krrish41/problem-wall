import java.util.*;

class Test {
    public static void main(String[] args) {
        Solution s = new Solution();
        Check.same(s.summaryRanges(new int[] {}), List.of(), "no numbers");
        Check.same(s.summaryRanges(new int[] {1, 2, 3, 6, 8, 9}), List.of("1->3", "6", "8->9"), "the example");
        Check.same(s.summaryRanges(new int[] {Integer.MIN_VALUE, Integer.MAX_VALUE}),
            List.of("-2147483648", "2147483647"), "the largest numbers");
        // Every set of numbers from -5 to 6: reading the texts back gives the set, and no two runs touch.
        for (int set = 0; set < 1 << 12; set++) {
            int n = 0;
            int[] a = new int[Integer.bitCount(set)];
            for (int i = 0; i < 12; i++) if ((set >> i & 1) == 1) a[n++] = i - 5;
            List<Integer> back = new ArrayList<>();
            int end = -99;
            for (String run : s.summaryRanges(a)) {
                String[] ends = run.split("->");
                int from = Integer.parseInt(ends[0]), to = Integer.parseInt(ends[ends.length - 1]);
                Check.same(from > end + 1, true, "a gap before " + run);
                Check.same(ends.length == 1 || from < to, true, "the form of " + run);
                for (int x = from; x <= to; x++) back.add(x);
                end = to;
            }
            Check.same(back.stream().mapToInt(x -> x).toArray(), a, "set " + set);
        }
    }
}
