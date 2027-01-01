import java.util.*;

class Example {
    static int[] span(int[] price) {
        int[] span = new int[price.length];
        Deque<Integer> higher = new ArrayDeque<>();     // prices fall to the top
        for (int day = 0; day < price.length; day++) {
            while (!higher.isEmpty() && price[higher.peek()] <= price[day]) {
                higher.pop();               // today hides this day
            }
            span[day] = higher.isEmpty() ? day + 1 : day - higher.peek();
            higher.push(day);
        }
        return span;
    }
}
