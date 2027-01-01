import java.util.*;

class Test {
    public static void main(String[] args) {
        Check.same(new Solution().isPalindrome("Top spot!"), true, "Top spot!");
        Random r = new Random(125);
        int yes = 0;
        for (int t = 0; t < 8000; t++) {
            StringBuilder s = new StringBuilder();
            int length = 1 + r.nextInt(8);
            for (int i = 0; i < length; i++) s.append("aAbB0 ,?".charAt(r.nextInt(8)));
            String clean = s.toString().toLowerCase().replaceAll("[^a-z0-9]", "");
            boolean want = new StringBuilder(clean).reverse().toString().equals(clean);
            if (want) yes++;
            Check.same(new Solution().isPalindrome(s.toString()), want, "\"" + s + "\"");
        }
        Check.same(yes > 500 && yes < 7500, true, "both answers occur");
    }
}
