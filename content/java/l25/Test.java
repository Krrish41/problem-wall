import java.util.*;

class Test {
    static boolean often(int[] nums, int target) {
        if (target <= 0) return target == 0;
        for (int x : nums) if (often(nums, target - x)) return true;
        return false;
    }

    public static void main(String[] args) {
        Check.same(Example.bestValue(new int[] {3, 4, 2}, new int[] {4, 5, 3}, 7), 9, "the bag of 7 kg");
        Random r = new Random(25);
        for (int t = 0; t < 2000; t++) {
            int n = 1 + r.nextInt(7), limit = r.nextInt(16);
            int[] weight = new int[n], value = new int[n];
            for (int i = 0; i < n; i++) {
                weight[i] = 1 + r.nextInt(8);
                value[i] = r.nextInt(10);
            }
            int best = 0;
            boolean exact = false;
            for (int pick = 0; pick < 1 << n; pick++) {
                int w = 0, v = 0;
                for (int i = 0; i < n; i++) if ((pick >> i & 1) == 1) { w += weight[i]; v += value[i]; }
                if (w <= limit) best = Math.max(best, v);
                exact |= w == limit;
            }
            String text = Arrays.toString(weight) + " " + Arrays.toString(value) + " limit " + limit;
            Check.same(Example.bestValue(weight, value, limit), best, "value of " + text);
            Check.same(Template.once(weight, limit), exact, "once " + text);
            Check.same(Template.often(weight, limit), often(weight, limit), "often " + text);
        }
    }
}
