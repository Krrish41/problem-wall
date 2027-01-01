import java.util.*;

class Template {
    // The sum of each ring, from the outside to the inside, with four borders.
    static List<Integer> ringSums(int[][] a) {
        List<Integer> sums = new ArrayList<>();
        int top = 0, bottom = a.length - 1;
        int left = 0, right = a[0].length - 1;
        while (top <= bottom && left <= right) {
            int sum = 0;
            for (int r = top; r <= bottom; r++) {
                for (int c = left; c <= right; c++) {
                    boolean edge = r == top || r == bottom
                            || c == left || c == right;
                    if (edge) sum += a[r][c];
                }
            }
            sums.add(sum);
            top++;                              // all four borders move inwards
            bottom--;
            left++;
            right--;
        }
        return sums;
    }
}
