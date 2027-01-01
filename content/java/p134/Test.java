import java.util.*;

class Test {
    static boolean works(int[] gas, int[] cost, int start) {
        int tank = 0;
        for (int k = 0; k < gas.length; k++) {
            int i = (start + k) % gas.length;
            tank += gas[i] - cost[i];
            if (tank < 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        Check.same(new Solution().canCompleteCircuit(new int[] {3, 1, 5, 2, 4}, new int[] {4, 2, 1, 4, 3}), 2, "the example");
        Random r = new Random(134);
        for (int t = 0; t < 6000; t++) {
            int n = 1 + r.nextInt(7);
            int[] gas = new int[n], cost = new int[n];
            for (int i = 0; i < n; i++) {
                gas[i] = r.nextInt(8);
                cost[i] = r.nextInt(8);
            }
            boolean any = false;
            for (int s = 0; s < n; s++) any |= works(gas, cost, s);
            int got = new Solution().canCompleteCircuit(gas, cost);
            String text = Arrays.toString(gas) + " " + Arrays.toString(cost) + " gave " + got;
            Check.same(got >= 0, any, text);
            if (got >= 0) Check.same(works(gas, cost, got), true, text);
        }
    }
}
