class Template {
    // The most coins on a way that goes only right and down.
    static int mostCoins(int[][] coins) {
        int rows = coins.length, columns = coins[0].length;
        int[][] best = new int[rows + 1][columns + 1];      // an extra border of 0
        for (int r = 1; r <= rows; r++) {
            for (int c = 1; c <= columns; c++) {
                int before = Math.max(best[r - 1][c], best[r][c - 1]);
                best[r][c] = before + coins[r - 1][c - 1];
            }
        }
        return best[rows][columns];
    }
}
