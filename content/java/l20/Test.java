import java.util.*;

class Test {
    static final int FAR = 1_000_000;

    // All distances with Floyd and Warshall, a method without any queue.
    static int[][] all(boolean[][] edge) {
        int n = edge.length;
        int[][] d = new int[n][n];
        for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) d[i][j] = i == j ? 0 : edge[i][j] ? 1 : FAR;
        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
        }
        return d;
    }

    public static void main(String[] args) {
        Check.same(Example.fewest(3, 10, 20), 3, "the example");
        for (int top = 1; top <= 30; top++) {
            boolean[][] edge = new boolean[top + 1][top + 1];
            for (int x = 0; x <= top; x++) {
                if (2 * x <= top) edge[x][2 * x] = true;
                if (x > 0) edge[x][x - 1] = true;
            }
            int[][] d = all(edge);
            for (int a = 0; a <= top; a++) {
                for (int b = 0; b <= top; b++) {
                    Check.same(Example.fewest(a, b, top), d[a][b] == FAR ? -1 : d[a][b], a + " to " + b + ", top " + top);
                }
            }
        }
        Random r = new Random(20);
        for (int t = 0; t < 1500; t++) {
            int n = 1 + r.nextInt(9);
            boolean[][] edge = new boolean[n][n];
            List<List<Integer>> near = new ArrayList<>();
            for (int i = 0; i < n; i++) {
                near.add(new ArrayList<>());
                for (int j = 0; j < n; j++) {
                    edge[i][j] = r.nextInt(4) == 0;
                    if (edge[i][j]) near.get(i).add(j);
                }
            }
            int start = r.nextInt(n);
            int[] want = Arrays.stream(all(edge)[start]).map(x -> x >= FAR ? -1 : x).toArray();
            Check.same(Template.steps(near, start), want, "graph " + t);
        }
    }
}
