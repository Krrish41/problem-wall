import java.util.*;

class RandomizedSet {
    private final Map<Integer, Integer> placeOf = new HashMap<>();
    private final List<Integer> values = new ArrayList<>();
    private final Random random = new Random();

    public boolean insert(int val) {
        if (placeOf.containsKey(val)) return false;
        placeOf.put(val, values.size());
        values.add(val);
        return true;
    }

    public boolean remove(int val) {
        Integer place = placeOf.remove(val);
        if (place == null) return false;
        int last = values.remove(values.size() - 1);
        if (place < values.size()) {            // it wasn't the last one itself
            values.set(place, last);
            placeOf.put(last, place);
        }
        return true;
    }

    public int getRandom() {
        return values.get(random.nextInt(values.size()));
    }
}
