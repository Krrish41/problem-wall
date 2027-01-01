import java.util.*;

class Template {
    // A list with an O(1) look-up: the map holds the place of each value.
    private final Map<Integer, Integer> placeOf = new HashMap<>();
    private final List<Integer> values = new ArrayList<>();

    boolean add(int x) {
        if (placeOf.containsKey(x)) return false;
        placeOf.put(x, values.size());          // change both, always
        values.add(x);
        return true;
    }

    boolean contains(int x) {
        return placeOf.containsKey(x);          // fast by value
    }

    int get(int place) {
        return values.get(place);               // fast by place
    }
}
