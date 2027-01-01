import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(Example.rooms(new int[][] {{0, 3}, {1, 5}, {3, 6}, {4, 8}, {5, 9}}), 3, "the example");
        Random r = new Random(10);
        for (int t = 0; t < 4000; t++) {
            int[][] a = new int[r.nextInt(7)][];
            int[] busy = new int[20];
            for (int i = 0; i < a.length; i++) {
                int from = r.nextInt(12);
                a[i] = new int[] {from, from + 1 + r.nextInt(6)};
                for (int h = a[i][0]; h < a[i][1]; h++) busy[h]++;
            }
            int most = Arrays.stream(busy).max().getAsInt();
            Check.same(Example.rooms(a), most, "rooms for " + Arrays.deepToString(a));
            Check.same(Template.fits(a), most <= 1, "overlap in " + Arrays.deepToString(a));
        }
    }
}
