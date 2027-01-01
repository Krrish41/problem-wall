import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(496);
        for (int t = 0; t < 3000; t++) {
            List<Integer> all = new ArrayList<>();
            for (int i = 0; i < 12; i++) all.add(100 * i + r.nextInt(100));
            Collections.shuffle(all, r);
            int[] large = all.stream().limit(1 + r.nextInt(12)).mapToInt(x -> x).toArray();
            List<Integer> some = new ArrayList<>();
            for (int x : large) if (r.nextBoolean()) some.add(x);
            Collections.shuffle(some, r);
            int[] small = some.stream().mapToInt(x -> x).toArray(), want = new int[small.length];
            for (int i = 0; i < small.length; i++) {
                int at = 0;
                while (large[at] != small[i]) at++;
                while (at < large.length && large[at] <= small[i]) at++;
                want[i] = at == large.length ? -1 : large[at];
            }
            Check.same(new Solution().nextGreaterElement(small, large), want, Arrays.toString(small) + " in " + Arrays.toString(large));
        }
    }
}
