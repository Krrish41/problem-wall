import java.util.*;

class Test {
    // Breadth first over the amounts: the first round that reaches the target is the answer.
    static int rounds(int[] coins, int amount) {
        Set<Integer> seen = new HashSet<>(Set.of(0));
        List<Integer> edge = List.of(0);
        for (int round = 0; !edge.isEmpty(); round++) {
            if (edge.contains(amount)) return round;
            List<Integer> next = new ArrayList<>();
            for (int sum : edge) for (int c : coins) {
                if (c <= amount - sum && seen.add(sum + c)) next.add(sum + c);
            }
            edge = next;
        }
        return -1;
    }

    public static void main(String[] args) {
        Random r = new Random(322);
        for (int t = 0; t < 3000; t++) {
            int[] coins = r.ints(1 + r.nextInt(4), 1, 13).toArray();
            int amount = r.nextInt(50);
            Check.same(new Solution().coinChange(coins, amount), rounds(coins, amount), Arrays.toString(coins) + " for " + amount);
        }
        Check.same(new Solution().coinChange(new int[] {Integer.MAX_VALUE}, 2), -1, "a coin that is too large");
    }
}
