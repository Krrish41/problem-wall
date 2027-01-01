import java.util.*;

class Solution {
    public int[] nextGreaterElements(int[] nums) {
        int n = nums.length;
        int[] out = new int[n];
        Arrays.fill(out, -1);
        Deque<Integer> waiting = new ArrayDeque<>();
        for (int i = 0; i < 2 * n; i++) {
            int x = nums[i % n];
            while (!waiting.isEmpty() && nums[waiting.peek()] < x) {
                out[waiting.pop()] = x;
            }
            if (i < n) waiting.push(i);
        }
        return out;
    }
}
