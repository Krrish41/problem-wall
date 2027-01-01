import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(39);
        for (int t = 0; t < 2000; t++) {
            int[] c = r.ints(2, 12).distinct().limit(1 + r.nextInt(4)).toArray();
            int target = 1 + r.nextInt(25);
            List<List<Integer>> got = new Solution().combinationSum(c, target);
            Check.same(got.size(), ways(c, 0, target), Arrays.toString(c) + " " + target);
            Check.same(new HashSet<>(got).size(), got.size(), "no repeats");
            for (List<Integer> g : got) Check.same(g.stream().mapToInt(Integer::intValue).sum(), target, "sum");
        }
    }

    static int ways(int[] c, int from, int left) {
        if (from == c.length) return left == 0 ? 1 : 0;
        int total = 0;
        for (int rest = left; rest >= 0; rest -= c[from]) total += ways(c, from + 1, rest);
        return total;
    }
}
