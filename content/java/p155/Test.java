import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(155);
        for (int t = 0; t < 500; t++) {
            MinStack stack = new MinStack();
            List<Integer> plain = new ArrayList<>();
            for (int i = 0; i < 60; i++) {
                if (plain.isEmpty() || r.nextInt(5) < 3) {
                    int x = r.nextInt(7) == 0 ? Integer.MIN_VALUE : r.nextInt(400) - 200;
                    stack.push(x);
                    plain.add(x);
                } else {
                    stack.pop();
                    plain.remove(plain.size() - 1);
                }
                if (plain.isEmpty()) continue;
                Check.same(stack.top(), plain.get(plain.size() - 1), "top of " + plain);
                Check.same(stack.getMin(), Collections.min(plain), "smallest of " + plain);
            }
        }
    }
}
