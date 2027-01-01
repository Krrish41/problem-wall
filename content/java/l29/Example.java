class Example {
    // The tickets 1 to n without one. Which one is missing?
    static int missing(int[] tickets) {
        int n = tickets.length + 1, left = 0;
        for (int i = 1; i <= n; i++) left ^= i;
        for (int ticket : tickets) left ^= ticket;      // pairs cancel out
        return left;
    }
}
