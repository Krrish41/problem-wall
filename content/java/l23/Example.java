class Example {
    // Ways from the upper left to the lower right corner, only right and down.
    static long ways(boolean[][] hole) {
        int columns = hole[0].length;
        long[] ways = new long[columns];            // one row is enough
        ways[0] = 1;
        for (boolean[] row : hole) {
            for (int c = 0; c < columns; c++) {
                if (row[c]) ways[c] = 0;
                else if (c > 0) ways[c] += ways[c - 1];     // above + left
            }
        }
        return ways[columns - 1];
    }
}
