import java.util.*;

class Test {

    public static void main(String[] args) {
        Random r = new Random(875);
        for (int t = 0; t < 3000; t++) {
            int[] p = new int[1 + r.nextInt(6)];
            for (int i = 0; i < p.length; i++) p[i] = 1 + r.nextInt(30);
            int h = p.length + r.nextInt(30), want = 1;
            while (true) {
                int hours = 0;
                for (int x : p) hours += (x + want - 1) / want;
                if (hours <= h) break;
                want++;
            }
            Check.same(new Solution().minEatingSpeed(p, h), want, Arrays.toString(p) + " " + h);
        }
        Check.same(new Solution().minEatingSpeed(new int[] {1_000_000_000, 1_000_000_000, 1_000_000_000}, 3), 1_000_000_000, "large");
    }
}
