import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(1);
        int tested = 0;
        while (tested < 3000) {
            int[] a = r.ints(2 + r.nextInt(8), -20, 21).toArray();
            int target = r.nextInt(81) - 40, pairs = 0;
            int[] want = null;
            for (int i = 0; i < a.length; i++) {
                for (int j = i + 1; j < a.length; j++) {
                    if (a[i] + a[j] != target) continue;
                    pairs++;
                    want = new int[] {i, j};
                }
            }
            if (pairs != 1) continue;       // the problem promises one pair
            Check.same(new Solution().twoSum(a, target), want, Arrays.toString(a) + " for " + target);
            tested++;
        }
    }
}
