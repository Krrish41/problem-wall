import java.util.*;

class Solution {
    public int findMinArrowShots(int[][] points) {
        Arrays.sort(points, (a, b) -> Integer.compare(a[1], b[1]));
        int arrows = 0;
        long last = Long.MIN_VALUE;                 // where the last arrow flew
        for (int[] balloon : points) {
            if (balloon[0] <= last) continue;           // it has burst already
            arrows++;
            last = balloon[1];
        }
        return arrows;
    }
}
