import java.util.Arrays;

class Example {
    // The smallest total waiting time if the customers are served one by one.
    static long waiting(int[] minutes) {
        int[] order = minutes.clone();
        Arrays.sort(order);                     // the shortest first
        long total = 0, now = 0;
        for (int m : order) {
            total += now;                       // this customer waited until now
            now += m;
        }
        return total;
    }
}
