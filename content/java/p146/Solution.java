import java.util.*;

class LRUCache {
    private static class Node {
        int key, value;
        Node before, after;
    }

    private final int capacity;
    private final Map<Integer, Node> map = new HashMap<>();
    private final Node front = new Node(), back = new Node();   // two helpers

    public LRUCache(int capacity) {
        this.capacity = capacity;
        front.after = back;
        back.before = front;
    }

    public int get(int key) {
        Node node = map.get(key);
        if (node == null) return -1;
        unlink(node);
        addFirst(node);                     // it was used just now
        return node.value;
    }

    public void put(int key, int value) {
        Node node = map.get(key);
        if (node != null) {
            unlink(node);
        } else {
            node = new Node();
            node.key = key;
            map.put(key, node);
        }
        node.value = value;
        addFirst(node);
        if (map.size() > capacity) {
            Node last = back.before;        // unused for the longest time
            unlink(last);
            map.remove(last.key);
        }
    }

    private void unlink(Node node) {
        node.before.after = node.after;
        node.after.before = node.before;
    }

    private void addFirst(Node node) {
        node.before = front;
        node.after = front.after;
        front.after.before = node;
        front.after = node;
    }
}
