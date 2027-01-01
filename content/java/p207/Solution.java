import java.util.*;

class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> needs = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) needs.add(new ArrayList<>());
        for (int[] p : prerequisites) needs.get(p[0]).add(p[1]);
        int[] state = new int[numCourses];       // 0 new, 1 on the path, 2 done
        for (int i = 0; i < numCourses; i++) {
            if (loops(i, needs, state)) return false;
        }
        return true;
    }

    private boolean loops(int course, List<List<Integer>> needs, int[] state) {
        if (state[course] == 1) return true;     // back on our path
        if (state[course] == 2) return false;    // checked before
        state[course] = 1;
        for (int other : needs.get(course)) {
            if (loops(other, needs, state)) return true;
        }
        state[course] = 2;
        return false;
    }
}
