import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(225);
        for (int t = 0; t < 1000; t++) {
            MyStack stack = new MyStack();
            Deque<Integer> real = new ArrayDeque<>();
            for (int step = 0; step < 40; step++) {
                int kind = r.nextInt(5);
                if (kind < 2) {
                    int x = r.nextInt(100);
                    stack.push(x);
                    real.push(x);
                } else if (kind == 2 && !real.isEmpty()) {
                    Check.same(stack.pop(), real.pop(), "pop");
                } else if (kind == 3 && !real.isEmpty()) {
                    Check.same(stack.top(), real.peek(), "top");
                }
                Check.same(stack.empty(), real.isEmpty(), "empty");
            }
        }
    }
}
