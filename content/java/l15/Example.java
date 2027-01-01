import java.util.*;

class Example {
    // Pairs i < j with a[j] - a[i] = j - i.
    static long pairs(int[] a) {
        Map<Integer, Integer> seen = new HashMap<>();
        long pairs = 0;
        for (int i = 0; i < a.length; i++) {
            int key = a[i] - i;
            pairs += seen.getOrDefault(key, 0);     // first ask
            seen.merge(key, 1, Integer::sum);       // then store
        }
        return pairs;
    }
}
