import java.util.*;

class Solution {
    public int[] findOrder(int numCourses, int[][] prerequisites) {
        List<List<Integer>> followers = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) followers.add(new ArrayList<>());
        int[] missing = new int[numCourses];
        for (int[] p : prerequisites) {
            followers.get(p[1]).add(p[0]);
            missing[p[0]]++;
        }
        Deque<Integer> ready = new ArrayDeque<>();
        for (int i = 0; i < numCourses; i++) {
            if (missing[i] == 0) ready.add(i);
        }
        int[] order = new int[numCourses];
        int done = 0;
        while (!ready.isEmpty()) {
            int now = ready.poll();
            order[done++] = now;
            for (int later : followers.get(now)) {
                if (--missing[later] == 0) ready.add(later);
            }
        }
        return done == order.length ? order : new int[0];
    }
}
