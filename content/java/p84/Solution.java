import java.util.*;

class Solution {
    public int largestRectangleArea(int[] heights) {
        int n = heights.length, best = 0;
        Deque<Integer> rising = new ArrayDeque<>();
        for (int i = 0; i <= n; i++) {
            int now = i == n ? 0 : heights[i];
            while (!rising.isEmpty() && heights[rising.peek()] > now) {
                int height = heights[rising.pop()];
                int left = rising.isEmpty() ? -1 : rising.peek();
                best = Math.max(best, height * (i - left - 1));
            }
            rising.push(i);
        }
        return best;
    }
}
