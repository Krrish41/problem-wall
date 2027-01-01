class Template {
    // Fewest stops to fill up. The stations are sorted, a full tank lasts "range".
    static int fewestStops(int[] stations, int goal, int range) {
        int stops = 0, start = 0, i = 0;    // start: where the tank was full last
        while (start + range < goal) {
            int furthest = start;
            while (i < stations.length && stations[i] <= start + range) {
                furthest = stations[i++];       // the last one that is in reach
            }
            if (furthest == start) return -1;   // no station is in reach
            start = furthest;
            stops++;
        }
        return stops;
    }
}
