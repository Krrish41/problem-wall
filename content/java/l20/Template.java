import java.util.*;

class Template {
    // Steps on the shortest way from start to every spot, -1 if there is none.
    static int[] steps(List<List<Integer>> near, int start) {
        int[] steps = new int[near.size()];
        Arrays.fill(steps, -1);
        steps[start] = 0;
        Queue<Integer> queue = new ArrayDeque<>(List.of(start));
        while (!queue.isEmpty()) {
            int spot = queue.remove();
            for (int next : near.get(spot)) {
                if (steps[next] >= 0) continue;     // reached before
                steps[next] = steps[spot] + 1;      // mark it right away
                queue.add(next);
            }
        }
        return steps;
    }
}
