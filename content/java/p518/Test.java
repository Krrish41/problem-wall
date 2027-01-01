import java.util.*;

class Test {
    static int ways(int[] coins, int i, int rest) {
        if (rest == 0) return 1;
        if (rest < 0 || i == coins.length) return 0;
        return ways(coins, i, rest - coins[i]) + ways(coins, i + 1, rest);
    }

    public static void main(String[] args) {
        Check.same(new Solution().change(8, new int[] {2, 3, 5}), 3, "the example");
        Random r = new Random(518);
        for (int t = 0; t < 2000; t++) {
            List<Integer> all = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6, 7, 8, 9));
            Collections.shuffle(all, r);
            int[] coins = all.subList(0, 1 + r.nextInt(4)).stream().mapToInt(x -> x).toArray();
            int amount = r.nextInt(25);
            Check.same(new Solution().change(amount, coins), ways(coins, 0, amount), amount + " with " + Arrays.toString(coins));
        }
    }
}
