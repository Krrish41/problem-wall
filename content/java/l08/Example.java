class Example {
    static int exit(char[][] g, int r, int c) {
        int[][] dist = Template.steps(g, r, c);
        int best = -1;
        for (int y = 0; y < g.length; y++) {
            for (int x = 0; x < g[0].length; x++) {
                boolean border = y == 0 || x == 0 || y == g.length - 1 || x == g[0].length - 1;
                boolean other = y != r || x != c;
                if (border && other && dist[y][x] >= 0 && (best < 0 || dist[y][x] < best)) {
                    best = dist[y][x];
                }
            }
        }
        return best;
    }
}
