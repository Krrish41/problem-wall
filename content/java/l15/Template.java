import java.util.*;

class Template {
    // How often does each number occur?
    static Map<Integer, Integer> count(int[] a) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int x : a) count.merge(x, 1, Integer::sum);
        return count;
    }

    // Where does each number stand for the first time?
    static Map<Integer, Integer> first(int[] a) {
        Map<Integer, Integer> first = new HashMap<>();
        for (int i = 0; i < a.length; i++) first.putIfAbsent(a[i], i);
        return first;
    }

    // All places of each number.
    static Map<Integer, List<Integer>> places(int[] a) {
        Map<Integer, List<Integer>> places = new HashMap<>();
        for (int i = 0; i < a.length; i++) {
            places.computeIfAbsent(a[i], k -> new ArrayList<>()).add(i);
        }
        return places;
    }
}
