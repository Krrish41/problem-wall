import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(209);
        for (int t = 0; t < 4000; t++) {
            int[] a = new int[1 + r.nextInt(12)];
            for (int i = 0; i < a.length; i++) a[i] = 1 + r.nextInt(6);
            int target = 1 + r.nextInt(30), want = 0;
            for (int i = 0; i < a.length; i++) {
                for (int j = i, sum = 0; j < a.length; j++) {
                    sum += a[j];
                    if (sum >= target && (want == 0 || j - i + 1 < want)) want = j - i + 1;
                }
            }
            Check.same(new Solution().minSubArrayLen(target, a), want, Arrays.toString(a) + " " + target);
        }
    }
}
