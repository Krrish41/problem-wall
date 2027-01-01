import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(1046);
        for (int t = 0; t < 4000; t++) {
            int[] a = r.ints(1 + r.nextInt(10), 1, 20).toArray();
            List<Integer> list = new ArrayList<>();
            for (int x : a) list.add(x);
            while (list.size() > 1) {
                Collections.sort(list);
                int first = list.remove(list.size() - 1), second = list.remove(list.size() - 1);
                if (first != second) list.add(first - second);
            }
            Check.same(new Solution().lastStoneWeight(a.clone()), list.isEmpty() ? 0 : list.get(0), Arrays.toString(a));
        }
    }
}
