class Example {
    // After how many cables is everyone connected? -1 if never.
    static int allConnected(int n, int[][] cables) {
        Template groups = new Template(n);
        for (int i = 0; i < cables.length; i++) {
            groups.join(cables[i][0], cables[i][1]);
            if (groups.groups == 1) return i + 1;
        }
        return -1;
    }
}
