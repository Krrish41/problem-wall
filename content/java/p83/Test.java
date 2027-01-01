import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(83);
        for (int t = 0; t < 4000; t++) {
            int[] a = r.ints(r.nextInt(12), -3, 5).sorted().toArray();
            int[] want = Arrays.stream(a).distinct().toArray();
            Check.same(Check.values(new Solution().deleteDuplicates(Check.list(a))), want, Arrays.toString(a));
        }
    }
}
