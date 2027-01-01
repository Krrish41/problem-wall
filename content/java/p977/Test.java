import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(977);
        for (int t = 0; t < 4000; t++) {
            int[] a = new int[1 + r.nextInt(12)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(21) - 10;
            Arrays.sort(a);
            int[] want = Arrays.stream(a).map(x -> x * x).sorted().toArray();
            Check.same(new Solution().sortedSquares(a), want, Arrays.toString(a));
        }
    }
}
