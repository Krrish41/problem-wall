import java.util.*;

class Solution {
    public int lastStoneWeight(int[] stones) {
        PriorityQueue<Integer> heap =               // the heaviest on top
            new PriorityQueue<>(Collections.reverseOrder());
        for (int stone : stones) heap.add(stone);
        while (heap.size() > 1) {
            int first = heap.remove(), second = heap.remove();
            if (first > second) heap.add(first - second);
        }
        return heap.isEmpty() ? 0 : heap.remove();
    }
}
