import java.util.*;

class Test {
    static int far(int[] p) {
        return p[0] * p[0] + p[1] * p[1];
    }

    public static void main(String[] args) {
        Random r = new Random(973);
        for (int t = 0; t < 3000; t++) {
            int[][] a = new int[1 + r.nextInt(9)][];
            for (int i = 0; i < a.length; i++) a[i] = new int[] {r.nextInt(9) - 4, r.nextInt(9) - 4};
            int k = 1 + r.nextInt(a.length);
            int[][] got = new Solution().kClosest(a, k);
            List<int[]> left = new ArrayList<>(Arrays.asList(a));
            for (int[] p : got) Check.same(left.remove(p), true, "a point of the input, used once");
            int[] want = Arrays.stream(a).mapToInt(Test::far).sorted().limit(k).toArray();
            Check.same(Arrays.stream(got).mapToInt(Test::far).sorted().toArray(), want, Arrays.deepToString(a) + " k " + k);
        }
        Check.same(new Solution().kClosest(new int[][] {{32767, 32767}, {1, 1}}, 1), new int[][] {{1, 1}}, "the largest int");
    }
}
