import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(new Solution().findMinArrowShots(new int[][] {{1, 4}, {3, 7}, {6, 9}, {8, 12}, {2, 3}}), 2, "the example");
        int min = Integer.MIN_VALUE, max = Integer.MAX_VALUE;
        Check.same(new Solution().findMinArrowShots(new int[][] {{max - 1, max}, {min, min + 1}}), 2, "far apart");
        Check.same(new Solution().findMinArrowShots(new int[][] {{min, max}, {min, min}, {max, max}}), 2, "the whole range");
        Random r = new Random(452);
        for (int t = 0; t < 3000; t++) {
            int[][] balloons = new int[1 + r.nextInt(6)][];
            for (int i = 0; i < balloons.length; i++) {
                int from = r.nextInt(9);
                balloons[i] = new int[] {from, from + 1 + r.nextInt(9 - from)};
            }
            String text = Arrays.deepToString(balloons);
            int want = 99;
            for (int shots = 0; shots < 1 << 10; shots++) {
                boolean all = true;
                for (int[] b : balloons) {
                    boolean hit = false;
                    for (int x = b[0]; x <= b[1]; x++) if ((shots >> x & 1) == 1) hit = true;
                    all &= hit;
                }
                if (all) want = Math.min(want, Integer.bitCount(shots));
            }
            Check.same(new Solution().findMinArrowShots(balloons), want, text);
        }
    }
}
