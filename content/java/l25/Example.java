class Example {
    // The best value for a bag that carries at most this weight. Each thing once.
    static int bestValue(int[] weight, int[] value, int limit) {
        int[] best = new int[limit + 1];
        for (int i = 0; i < weight.length; i++) {
            for (int w = limit; w >= weight[i]; w--) {      // large to small
                best[w] = Math.max(best[w], best[w - weight[i]] + value[i]);
            }
        }
        return best[limit];
    }
}
