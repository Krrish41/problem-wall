import java.util.*;

class Solution {
    public int[] nextGreaterElement(int[] nums1, int[] nums2) {
        Map<Integer, Integer> next = new HashMap<>();
        Deque<Integer> waiting = new ArrayDeque<>();
        for (int x : nums2) {
            while (!waiting.isEmpty() && waiting.peek() < x) {
                next.put(waiting.pop(), x);
            }
            waiting.push(x);
        }
        int[] out = new int[nums1.length];
        for (int i = 0; i < nums1.length; i++) {
            out[i] = next.getOrDefault(nums1[i], -1);
        }
        return out;
    }
}
