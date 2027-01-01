import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(232);
        for (int t = 0; t < 1000; t++) {
            MyQueue queue = new MyQueue();
            Queue<Integer> real = new ArrayDeque<>();
            for (int step = 0; step < 40; step++) {
                int kind = r.nextInt(5);
                if (kind < 2) {
                    int x = r.nextInt(100);
                    queue.push(x);
                    real.add(x);
                } else if (kind == 2 && !real.isEmpty()) {
                    Check.same(queue.pop(), real.remove(), "pop");
                } else if (kind == 3 && !real.isEmpty()) {
                    Check.same(queue.peek(), real.peek(), "peek");
                }
                Check.same(queue.empty(), real.isEmpty(), "empty");
            }
        }
    }
}
