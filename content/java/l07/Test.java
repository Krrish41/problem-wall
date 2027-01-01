import java.util.*;

class Test {

    public static void main(String[] args) {
        for (int n = 1; n <= 10; n++) {
            for (int size = 0; size <= n; size++) {
                int want = 0;
                for (int m = 0; m < 1 << n; m++) if (Integer.bitCount(m) == size) want++;
                Check.same(new HashSet<>(Template.choose(n, size)).size(), want, n + " choose " + size);
            }
        }
        Check.same(Example.brackets(3), List.of("((()))", "(()())", "(())()", "()(())", "()()()"), "3 pairs");
    }
}
