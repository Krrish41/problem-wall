import java.util.*;

class Template {
    // Every way to choose size numbers from 1..n.
    static List<List<Integer>> choose(int n, int size) {
        List<List<Integer>> out = new ArrayList<>();
        walk(1, n, size, new ArrayList<>(), out);
        return out;
    }

    static void walk(int from, int n, int size,
                     List<Integer> picked, List<List<Integer>> out) {
        if (picked.size() == size) {
            out.add(new ArrayList<>(picked));        // a copy
            return;
        }
        for (int x = from; x <= n; x++) {
            picked.add(x);                           // choose
            walk(x + 1, n, size, picked, out);       // go deeper
            picked.remove(picked.size() - 1);        // take back
        }
    }
}
