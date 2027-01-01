import java.util.*;

class Test {
    static boolean palindrome(String s) {
        return new StringBuilder(s).reverse().toString().equals(s);
    }

    public static void main(String[] args) {
        Random r = new Random(214);
        for (int t = 0; t < 8000; t++) {
            StringBuilder text = new StringBuilder();
            int length = r.nextInt(11), letters = 1 + r.nextInt(3);
            for (int i = 0; i < length; i++) text.append((char) ('a' + r.nextInt(letters)));
            String s = text.toString(), want = null;
            // Add 0, 1, 2 ... letters. What is added has to mirror the end of s.
            for (int add = 0; want == null; add++) {
                String front = new StringBuilder(s.substring(length - add)).reverse().toString();
                if (palindrome(front + s)) want = front + s;
            }
            Check.same(new Solution().shortestPalindrome(s), want, "\"" + s + "\"");
        }
    }
}
