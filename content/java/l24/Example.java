class Example {
    // Length of the longest stretch that stands in both texts without a gap.
    static int commonStretch(String a, String b) {
        int[][] ending = new int[a.length() + 1][b.length() + 1];
        int best = 0;
        for (int i = 1; i <= a.length(); i++) {
            for (int j = 1; j <= b.length(); j++) {
                if (a.charAt(i - 1) != b.charAt(j - 1)) continue;   // stays 0
                ending[i][j] = ending[i - 1][j - 1] + 1;
                best = Math.max(best, ending[i][j]);
            }
        }
        return best;
    }
}
