import java.util.*;

class Test {
    // Tries every mix of pushes and pops and collects all orders that come out.
    static void all(int[] pushed, int in, Deque<Integer> stack, List<Integer> out, Set<List<Integer>> found) {
        if (out.size() == pushed.length) {
            found.add(new ArrayList<>(out));
            return;
        }
        if (in < pushed.length) {
            stack.push(pushed[in]);
            all(pushed, in + 1, stack, out, found);
            stack.pop();
        }
        if (!stack.isEmpty()) {
            int x = stack.pop();
            out.add(x);
            all(pushed, in, stack, out, found);
            out.removeLast();
            stack.push(x);
        }
    }

    public static void main(String[] args) {
        Random r = new Random(946);
        for (int n = 1; n <= 6; n++) {
            List<Integer> numbers = new ArrayList<>();
            for (int i = 0; i < n; i++) numbers.add(300 + 7 * i);
            for (int t = 0; t < 40; t++) {
                Collections.shuffle(numbers, r);
                int[] pushed = numbers.stream().mapToInt(x -> x).toArray();
                Set<List<Integer>> found = new HashSet<>();
                all(pushed, 0, new ArrayDeque<>(), new ArrayList<>(), found);
                for (List<Integer> order : found) check(pushed, order, true);
                for (int k = 0; k < 60; k++) {
                    List<Integer> order = new ArrayList<>(numbers);
                    Collections.shuffle(order, r);
                    check(pushed, order, found.contains(order));
                }
            }
        }
    }

    static void check(int[] pushed, List<Integer> order, boolean want) {
        int[] popped = order.stream().mapToInt(x -> x).toArray();
        Check.same(new Solution().validateStackSequences(pushed, popped), want, Arrays.toString(pushed) + " and " + order);
    }
}
