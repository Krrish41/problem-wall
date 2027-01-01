import java.util.*;

class Template {
    // The k largest values, smallest of them first.
    static int[] largest(int[] a, int k) {
        PriorityQueue<Integer> heap = new PriorityQueue<>();   // min-heap
        for (int x : a) {
            heap.add(x);
            if (heap.size() > k) {
                heap.poll();      // the weakest leaves
            }
        }
        int[] out = new int[heap.size()];
        for (int i = 0; i < out.length; i++) {
            out[i] = heap.poll();
        }
        return out;
    }
}
