import java.util.*;

class Test {
    static int slow(int[] price, int stair) {
        if (stair >= price.length) return 0;
        return price[stair] + Math.min(slow(price, stair + 1), slow(price, stair + 2));
    }

    static int count(int n) {
        return n < 0 ? 0 : n == 0 ? 1 : count(n - 1) + count(n - 3) + count(n - 4);
    }

    public static void main(String[] args) {
        Check.same(Example.cheapest(new int[] {4, 1, 7, 2, 3}), 3, "the example");
        Random r = new Random(13);
        for (int t = 0; t < 2000; t++) {
            int[] price = r.ints(2 + r.nextInt(9), 0, 12).toArray();
            Check.same(Example.cheapest(price), Math.min(slow(price, 0), slow(price, 1)), Arrays.toString(price));
        }
        for (int n = 0; n <= 20; n++) Check.same(Template.ways(n), count(n), "ways for " + n);
    }
}
