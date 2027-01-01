class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;
        for (int r = 0; r < n; r++) {
            for (int c = r + 1; c < n; c++) {           // only above the diagonal
                int keep = matrix[r][c];
                matrix[r][c] = matrix[c][r];
                matrix[c][r] = keep;
            }
        }
        for (int[] row : matrix) {
            for (int i = 0, j = n - 1; i < j; i++, j--) {
                int keep = row[i];
                row[i] = row[j];
                row[j] = keep;
            }
        }
    }
}
