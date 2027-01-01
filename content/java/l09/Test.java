import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(9);
        for (int t = 0; t < 2000; t++) {
            int[] a = r.ints(1 + r.nextInt(12), -20, 20).toArray();
            int k = 1 + r.nextInt(a.length);
            int[] sorted = a.clone();
            Arrays.sort(sorted);
            Check.same(Template.largest(a, k), Arrays.copyOfRange(sorted, a.length - k, a.length), Arrays.toString(a) + " " + k);
        }
        Check.same(Example.lastStone(new int[] {3, 9, 5, 2, 6}), 1, "the example");
        for (int t = 0; t < 2000; t++) {
            int[] stones = r.ints(1 + r.nextInt(8), 1, 15).toArray();
            List<Integer> left = new ArrayList<>();
            for (int s : stones) left.add(s);
            while (left.size() > 1) {
                Collections.sort(left);
                int a = left.remove(left.size() - 1), b = left.remove(left.size() - 1);
                if (a > b) left.add(a - b);
            }
            Check.same(Example.lastStone(stones), left.isEmpty() ? 0 : left.get(0), Arrays.toString(stones));
        }
    }
}
