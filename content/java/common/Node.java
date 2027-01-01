import java.util.ArrayList;
import java.util.List;

// A node of a graph, as problem 133 uses it.
class Node {
    public int val;
    public List<Node> neighbors = new ArrayList<>();

    Node() {}

    Node(int val) {
        this.val = val;
    }
}
