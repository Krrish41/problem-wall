import java.util.*;

class Solution {
    public int[] dailyTemperatures(int[] t) {
        int[] wait = new int[t.length];
        Deque<Integer> open = new ArrayDeque<>();
        for (int day = 0; day < t.length; day++) {
            while (!open.isEmpty() && t[open.peek()] < t[day]) {
                int earlier = open.pop();
                wait[earlier] = day - earlier;
            }
            open.push(day);
        }
        return wait;
    }
}
