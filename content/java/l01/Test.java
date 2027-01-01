import java.util.HashSet;
import java.util.Set;

class Test {
    public static void main(String[] args) {
        for (int n = 1; n <= 5000; n++) {
            Set<Integer> seen = new HashSet<>();
            int x = n;
            while (x != 1 && seen.add(x)) x = Example.next(x);
            Check.same(Example.isHappy(n), x == 1, "happy " + n);
        }
        Check.same(Template.walk(Check.list(1, 2, 3, 4)), false, "open list");
        ListNode a = Check.list(1, 2, 3);
        a.next.next.next = a.next;
        Check.same(Template.walk(a), true, "looped list");
    }
}
