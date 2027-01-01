import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(146);
        for (int t = 0; t < 2000; t++) {
            int capacity = 1 + r.nextInt(4);
            LRUCache cache = new LRUCache(capacity);
            List<int[]> real = new ArrayList<>();           // the latest use at the end
            for (int step = 0; step < 40; step++) {
                int key = r.nextInt(6);
                int at = -1;
                for (int i = 0; i < real.size(); i++) if (real.get(i)[0] == key) at = i;
                int[] entry = at < 0 ? null : real.remove(at);
                if (r.nextBoolean()) {
                    if (entry != null) real.add(entry);
                    Check.same(cache.get(key), entry == null ? -1 : entry[1], "get " + key + " at step " + step);
                } else {
                    int value = r.nextInt(100);
                    cache.put(key, value);
                    real.add(new int[] {key, value});
                    if (real.size() > capacity) real.remove(0);
                }
            }
        }
    }
}
