import java.util.*;

class Test {
    static boolean jump(int[] a, int i) {
        if (i == a.length - 1) return true;
        for (int step = 1; step <= a[i] && i + step < a.length; step++) if (jump(a, i + step)) return true;
        return false;
    }

    public static void main(String[] args) {
        Check.same(new Solution().canJump(new int[] {1, 3, 0, 2, 0, 0, 5}), false, "the example");
        Random r = new Random(55);
        for (int t = 0; t < 5000; t++) {
            int[] a = new int[1 + r.nextInt(9)];
            for (int i = 0; i < a.length; i++) a[i] = r.nextInt(4);
            Check.same(new Solution().canJump(a), jump(a, 0), Arrays.toString(a));
        }
    }
}
