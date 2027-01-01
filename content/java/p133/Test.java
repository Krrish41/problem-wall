import java.util.*;

class Test {
    // Every node that can be reached, in the order of a breadth first search.
    static List<Node> all(Node start) {
        List<Node> out = new ArrayList<>(List.of(start));
        for (int i = 0; i < out.size(); i++) {
            for (Node n : out.get(i).neighbors) if (!out.contains(n)) out.add(n);
        }
        return out;
    }

    static List<List<Integer>> shape(List<Node> nodes) {
        List<List<Integer>> out = new ArrayList<>();
        for (Node n : nodes) {
            List<Integer> row = new ArrayList<>(List.of(n.val));
            for (Node m : n.neighbors) row.add(nodes.indexOf(m));
            out.add(row);
        }
        return out;
    }

    public static void main(String[] args) {
        Check.same(new Solution().cloneGraph(null), null, "no graph");
        Random r = new Random(133);
        for (int t = 0; t < 2000; t++) {
            Node[] nodes = new Node[1 + r.nextInt(7)];
            for (int i = 0; i < nodes.length; i++) {
                nodes[i] = new Node(i + 1);
                for (int j = 0; j < i; j++) {
                    if (j > 0 && r.nextInt(3) > 0) continue;    // node 0 joins all
                    nodes[i].neighbors.add(nodes[j]);
                    nodes[j].neighbors.add(nodes[i]);
                }
            }
            List<Node> old = all(nodes[0]), copy = all(new Solution().cloneGraph(nodes[0]));
            Check.same(shape(copy), shape(old), "the same shape");
            for (Node n : copy) Check.same(old.contains(n), false, "a new node");
        }
    }
}
