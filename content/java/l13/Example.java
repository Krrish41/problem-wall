class Example {
    static int cheapest(int[] price) {
        int before = price[0], now = price[1];
        for (int i = 2; i < price.length; i++) {
            int next = price[i] + Math.min(before, now);
            before = now;
            now = next;
        }
        return Math.min(before, now);      // the top is free
    }
}
