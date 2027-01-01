import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(217);
        for (int t = 0; t < 4000; t++) {
            int[] a = r.ints(1 + r.nextInt(9), -12, 13).toArray();
            boolean want = false;
            for (int i = 0; i < a.length; i++) {
                for (int j = 0; j < i; j++) want |= a[i] == a[j];
            }
            Check.same(new Solution().containsDuplicate(a), want, Arrays.toString(a));
        }
    }
}
