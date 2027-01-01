class Solution {
    public int maximalSquare(char[][] matrix) {
        int rows = matrix.length, columns = matrix[0].length, best = 0;
        int[][] side = new int[rows + 1][columns + 1];
        for (int r = 1; r <= rows; r++) {
            for (int c = 1; c <= columns; c++) {
                if (matrix[r - 1][c - 1] == '0') continue;
                int around = Math.min(side[r - 1][c], side[r][c - 1]);
                around = Math.min(around, side[r - 1][c - 1]);
                side[r][c] = 1 + around;
                best = Math.max(best, side[r][c]);
            }
        }
        return best * best;
    }
}
