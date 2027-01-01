import java.util.*;

class Test {
    static void check(List<Integer> different, Random r) {
        List<Integer> all = new ArrayList<>(different);
        all.addAll(different.subList(2, different.size()));
        Collections.shuffle(all, r);
        int[] got = new Solution().singleNumber(all.stream().mapToInt(x -> x).toArray());
        int[] want = {different.get(0), different.get(1)};
        Arrays.sort(got);
        Arrays.sort(want);
        Check.same(got, want, all.toString());
    }

    public static void main(String[] args) {
        Random r = new Random(260);
        check(List.of(9, 10, 5, 6), r);
        check(List.of(Integer.MIN_VALUE, 0, 7), r);          // they differ only in the highest bit
        check(List.of(Integer.MAX_VALUE, -1, 3), r);
        for (int t = 0; t < 4000; t++) {
            Set<Integer> different = new LinkedHashSet<>();
            while (different.size() < 2 + t % 7) different.add(r.nextInt(80) - 40);
            check(new ArrayList<>(different), r);
        }
    }
}
