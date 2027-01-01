import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(14);
        for (int t = 0; t < 5000; t++) {
            String[] a = new String[1 + r.nextInt(4)];
            for (int i = 0; i < a.length; i++) {
                StringBuilder b = new StringBuilder();
                for (int n = r.nextInt(6); n > 0; n--) b.append(r.nextInt(4) == 0 ? 'b' : 'a');
                a[i] = b.toString();
            }
            String want = "";
            for (int n = 1; n <= a[0].length(); n++) {
                String start = a[0].substring(0, n);
                if (Arrays.stream(a).allMatch(s -> s.startsWith(start))) want = start;
            }
            Check.same(new Solution().longestCommonPrefix(a), want, Arrays.toString(a));
        }
    }
}
