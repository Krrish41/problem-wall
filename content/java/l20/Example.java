import java.util.*;

class Example {
    // Fewest steps from one number to another. A step is * 2 or - 1,
    // and the numbers stay between 0 and top. -1 if there is no way.
    static int fewest(int from, int to, int top) {
        int[] steps = new int[top + 1];
        Arrays.fill(steps, -1);
        steps[from] = 0;
        Queue<Integer> queue = new ArrayDeque<>(List.of(from));
        while (!queue.isEmpty()) {
            int x = queue.remove();
            if (x == to) return steps[x];
            for (int next : new int[] {2 * x, x - 1}) {
                if (next < 0 || next > top || steps[next] >= 0) continue;
                steps[next] = steps[x] + 1;
                queue.add(next);
            }
        }
        return -1;
    }
}
