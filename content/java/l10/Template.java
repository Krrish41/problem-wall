import java.util.*;

class Template {
    // True if no two meetings overlap. Two that only touch are fine.
    static boolean fits(int[][] meetings) {
        int[][] sorted = meetings.clone();
        Arrays.sort(sorted, Comparator.comparingInt(m -> m[0]));
        for (int i = 1; i < sorted.length; i++) {
            if (sorted[i][0] < sorted[i - 1][1]) {
                return false;    // starts before the last one ends
            }
        }
        return true;
    }
}
