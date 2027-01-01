import java.util.Arrays;

class Test {
    public static void main(String[] args) {
        for (int n = 1; n <= 60; n++) {
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = i * 7 % 13;
            Check.same(Check.values(new Solution().middleNode(Check.list(a))), Arrays.copyOfRange(a, n / 2, n), "length " + n);
        }
    }
}
