class Template {
    // Length of the shortest text that contains both a and b as subsequences.
    static int shortestWithBoth(String a, String b) {
        int n = a.length(), m = b.length();
        int[][] length = new int[n + 1][m + 1];
        for (int i = 0; i <= n; i++) {
            for (int j = 0; j <= m; j++) {
                if (i == 0 || j == 0) {
                    length[i][j] = i + j;                       // one text is empty
                } else if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    length[i][j] = length[i - 1][j - 1] + 1;    // one for both
                } else {
                    length[i][j] = Math.min(length[i - 1][j], length[i][j - 1]) + 1;
                }
            }
        }
        return length[n][m];
    }
}
