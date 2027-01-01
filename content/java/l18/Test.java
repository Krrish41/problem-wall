import java.util.*;

class Test {
    static int[] digits(int x) {
        return Integer.toString(x).chars().map(c -> c - '0').toArray();
    }

    public static void main(String[] args) {
        Check.same(Check.values(Example.addOne(Check.list(4, 9, 9))), new int[] {5, 0, 0}, "the example");
        for (int x = 0; x < 12_000; x++) {
            Check.same(Check.values(Example.addOne(Check.list(digits(x)))), digits(x + 1), x + " + 1");
        }
        for (int n = 1; n < 40; n++) {
            int[] a = new int[n], back = new int[n];
            for (int i = 0; i < n; i++) back[n - 1 - i] = a[i] = i;
            Check.same(Template.middle(Check.list(a)).val, (n - 1) / 2, "middle of " + n);
            Check.same(Check.values(Template.reverse(Check.list(a))), back, n + " nodes turned round");
        }
    }
}
