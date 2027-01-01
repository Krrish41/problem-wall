class Solution {
    public int[][] floodFill(int[][] image, int sr, int sc, int color) {
        if (image[sr][sc] != color) fill(image, sr, sc, image[sr][sc], color);
        return image;
    }

    private void fill(int[][] g, int r, int c, int old, int color) {
        if (r < 0 || r >= g.length || c < 0 || c >= g[0].length) return;
        if (g[r][c] != old) return;
        g[r][c] = color;
        fill(g, r + 1, c, old, color);
        fill(g, r - 1, c, old, color);
        fill(g, r, c + 1, old, color);
        fill(g, r, c - 1, old, color);
    }
}
