import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(706);
        for (int t = 0; t < 300; t++) {
            MyHashMap map = new MyHashMap();
            Map<Integer, Integer> real = new HashMap<>();
            for (int step = 0; step < 200; step++) {
                // Few keys, and many of them in the same bucket.
                int key = r.nextInt(3) + 10_007 * r.nextInt(6);
                int kind = r.nextInt(3);
                if (kind == 0) {
                    int value = r.nextInt(100);
                    map.put(key, value);
                    real.put(key, value);
                } else if (kind == 1) {
                    map.remove(key);
                    real.remove(key);
                }
                Check.same(map.get(key), real.getOrDefault(key, -1), "get " + key);
            }
            for (int a = 0; a < 3; a++) for (int b = 0; b < 6; b++) {
                int key = a + 10_007 * b;
                Check.same(map.get(key), real.getOrDefault(key, -1), "at the end " + key);
            }
        }
    }
}
