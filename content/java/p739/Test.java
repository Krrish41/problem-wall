import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(739);
        for (int t = 0; t < 4000; t++) {
            int[] a = r.ints(1 + r.nextInt(12), 30, 38).toArray();
            int[] want = new int[a.length];
            for (int i = 0; i < a.length; i++) {
                for (int j = i + 1; j < a.length && want[i] == 0; j++) if (a[j] > a[i]) want[i] = j - i;
            }
            Check.same(new Solution().dailyTemperatures(a), want, Arrays.toString(a));
        }
    }
}
