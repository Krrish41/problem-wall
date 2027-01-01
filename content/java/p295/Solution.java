import java.util.*;

class MedianFinder {
    private final Queue<Integer> small =                // its largest is on top
            new PriorityQueue<>(Comparator.reverseOrder());
    private final Queue<Integer> large = new PriorityQueue<>();     // its smallest

    public void addNum(int num) {
        small.add(num);
        large.add(small.poll());
        if (large.size() > small.size()) small.add(large.poll());
    }

    public double findMedian() {
        if (small.size() > large.size()) return small.peek();
        return (small.peek() + large.peek()) / 2.0;
    }
}
