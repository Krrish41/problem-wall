import java.util.*;

class Template {
    // Two halves of a growing collection. The middle is always on top.
    private final Queue<Integer> small =                // its largest is on top
            new PriorityQueue<>(Comparator.reverseOrder());
    private final Queue<Integer> large = new PriorityQueue<>();     // its smallest

    void add(int x) {
        small.add(x);
        large.add(small.poll());            // the largest of the small half
        if (large.size() > small.size()) small.add(large.poll());
    }

    // The middle one, or the smaller one of two in the middle.
    int middle() {
        return small.peek();
    }
}
