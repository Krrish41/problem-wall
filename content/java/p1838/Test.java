import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(1838);
        for (int t = 0; t < 4000; t++) {
            int[] a = r.ints(1 + r.nextInt(9), 1, 16).toArray();
            int k = 1 + r.nextInt(20), want = 0;
            // For every target, also those not in the array: raise the closest ones first.
            for (int target = 1; target <= 40; target++) {
                int left = k, count = 0;
                int[] sorted = a.clone();
                Arrays.sort(sorted);
                for (int i = a.length - 1; i >= 0; i--) {
                    if (sorted[i] > target) continue;
                    left -= target - sorted[i];
                    if (left >= 0) count++;
                }
                want = Math.max(want, count);
            }
            Check.same(new Solution().maxFrequency(a.clone(), k), want, Arrays.toString(a) + " with " + k);
        }
        int[] large = new int[100_000];
        Arrays.fill(large, 100_000);
        large[0] = 1;
        Check.same(new Solution().maxFrequency(large, 1), 99_999, "a product beyond the range of an int");
    }
}
