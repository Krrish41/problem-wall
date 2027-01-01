import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(23);
        for (int t = 0; t < 4000; t++) {
            ListNode[] lists = new ListNode[r.nextInt(6)];
            List<Integer> all = new ArrayList<>();
            StringBuilder text = new StringBuilder();
            for (int i = 0; i < lists.length; i++) {
                int[] values = r.ints(r.nextInt(6), -15, 15).sorted().toArray();
                lists[i] = Check.list(values);
                for (int x : values) all.add(x);
                text.append(Arrays.toString(values));
            }
            Collections.sort(all);
            int[] want = all.stream().mapToInt(x -> x).toArray();
            Check.same(Check.values(new Solution().mergeKLists(lists)), want, text.toString());
        }
    }
}
