import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(15);
        for (int t = 0; t < 3000; t++) {
            int[] a = new int[3 + r.nextInt(9)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(11) - 5;
            Set<List<Integer>> want = new HashSet<>();
            for (int i = 0; i < a.length; i++) {
                for (int j = i + 1; j < a.length; j++) {
                    for (int k = j + 1; k < a.length; k++) {
                        if (a[i] + a[j] + a[k] != 0) continue;
                        int[] s = {a[i], a[j], a[k]};
                        Arrays.sort(s);
                        want.add(List.of(s[0], s[1], s[2]));
                    }
                }
            }
            List<List<Integer>> got = new Solution().threeSum(a.clone());
            Check.same(got.size(), want.size(), "count for " + Arrays.toString(a));
            Check.same(new HashSet<>(got), want, Arrays.toString(a));
        }
    }
}
