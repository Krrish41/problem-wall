class MyHashMap {
    private static class Node {
        int key, value;
        Node next;

        Node(int key, int value, Node next) {
            this.key = key;
            this.value = value;
            this.next = next;
        }
    }

    private static final int SIZE = 10_007;         // a prime spreads the keys well
    private final Node[] buckets = new Node[SIZE];

    private Node find(int key) {
        for (Node n = buckets[key % SIZE]; n != null; n = n.next) {
            if (n.key == key) return n;
        }
        return null;
    }

    public void put(int key, int value) {
        Node n = find(key);
        if (n != null) n.value = value;
        else buckets[key % SIZE] = new Node(key, value, buckets[key % SIZE]);
    }

    public int get(int key) {
        Node n = find(key);
        return n == null ? -1 : n.value;
    }

    public void remove(int key) {
        Node start = new Node(-1, -1, buckets[key % SIZE]);
        for (Node n = start; n.next != null; n = n.next) {
            if (n.next.key == key) {
                n.next = n.next.next;               // leave the node out
                break;
            }
        }
        buckets[key % SIZE] = start.next;
    }
}
