import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(200);
        for (int t = 0; t < 3000; t++) {
            int rows = 1 + r.nextInt(5), cols = 1 + r.nextInt(5);
            char[][] g = new char[rows][cols];
            int[] root = new int[rows * cols];
            for (int i = 0; i < root.length; i++) {
                g[i / cols][i % cols] = r.nextBoolean() ? '1' : '0';
                root[i] = i;
            }
            // Count the same with union find.
            int want = 0;
            for (int i = 0; i < root.length; i++) {
                if (g[i / cols][i % cols] != '1') continue;
                want++;
                if (i % cols > 0 && g[i / cols][i % cols - 1] == '1' && union(root, i, i - 1)) want--;
                if (i >= cols && g[i / cols - 1][i % cols] == '1' && union(root, i, i - cols)) want--;
            }
            Check.same(new Solution().numIslands(g), want, "grid " + t);
        }
    }

    static int find(int[] p, int x) {
        return p[x] == x ? x : (p[x] = find(p, p[x]));
    }

    static boolean union(int[] p, int a, int b) {
        int x = find(p, a), y = find(p, b);
        p[x] = y;
        return x != y;
    }
}
