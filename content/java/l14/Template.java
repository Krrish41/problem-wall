import java.util.*;

class Template {
    // For every place: where the next smaller value is, or n without one.
    static int[] nextSmaller(int[] a) {
        int[] next = new int[a.length];
        Arrays.fill(next, a.length);
        Deque<Integer> waiting = new ArrayDeque<>();    // values rise to the top
        for (int i = 0; i < a.length; i++) {
            while (!waiting.isEmpty() && a[i] < a[waiting.peek()]) {
                next[waiting.pop()] = i;    // a[i] is the first smaller one
            }
            waiting.push(i);
        }
        return next;                        // who still waits keeps n
    }
}
