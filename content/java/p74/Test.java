class Test {

    public static void main(String[] args) {
        for (int rows = 1; rows <= 6; rows++) {
            for (int cols = 1; cols <= 6; cols++) {
                int[][] m = new int[rows][cols];
                for (int i = 0; i < rows * cols; i++) m[i / cols][i % cols] = 2 * i + 1;
                for (int t = 0; t <= 2 * rows * cols + 1; t++) {
                    Check.same(new Solution().searchMatrix(m, t), t % 2 == 1 && t < 2 * rows * cols, rows + " x " + cols + ", " + t);
                }
            }
        }
    }
}
