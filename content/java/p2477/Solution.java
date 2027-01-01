import java.util.*;

class Solution {
    private List<List<Integer>> near;
    private int seats;
    private long fuel;

    public long minimumFuelCost(int[][] roads, int seats) {
        this.seats = seats;
        fuel = 0;
        near = new ArrayList<>();
        for (int i = 0; i <= roads.length; i++) near.add(new ArrayList<>());
        for (int[] road : roads) {
            near.get(road[0]).add(road[1]);
            near.get(road[1]).add(road[0]);
        }
        people(0, -1);
        return fuel;
    }

    // Everyone who starts in this city or comes through it.
    private int people(int city, int from) {
        int here = 1;
        for (int next : near.get(city)) {
            if (next != from) here += people(next, city);
        }
        if (city != 0) fuel += (here + seats - 1) / seats;
        return here;
    }
}
