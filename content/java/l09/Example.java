import java.util.*;

class Example {
    static int lastStone(int[] stones) {
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        for (int s : stones) heap.add(s);
        while (heap.size() > 1) {
            int difference = heap.poll() - heap.poll();
            if (difference > 0) heap.add(difference);
        }
        return heap.isEmpty() ? 0 : heap.peek();
    }
}
