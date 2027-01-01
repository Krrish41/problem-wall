class Template {
    // In how many ways is n a sum of the numbers 1, 3 and 4? Order counts.
    static int ways(int n) {
        int[] ways = new int[n + 1];       // 1. box i: the ways to reach i
        ways[0] = 1;                       // 2. the smallest case
        for (int i = 1; i <= n; i++) {     // 3. small before large
            for (int last : new int[] {1, 3, 4}) {
                if (last <= i) ways[i] += ways[i - last];    // 4. the rule
            }
        }
        return ways[n];                    // 5. where the answer lies
    }
}
