import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(new Solution().singleNumber(new int[] {6, 3, 5, 3, 6}), 5, "the example");
        Random r = new Random(136);
        for (int t = 0; t < 3000; t++) {
            Set<Integer> different = new LinkedHashSet<>();
            while (different.size() < 1 + t % 8) different.add(r.nextInt(60) - 30);
            List<Integer> all = new ArrayList<>(different);
            int single = all.get(0);
            all.addAll(all.subList(1, all.size()).stream().toList());
            Collections.shuffle(all, r);
            Check.same(new Solution().singleNumber(all.stream().mapToInt(x -> x).toArray()), single, all.toString());
        }
    }
}
