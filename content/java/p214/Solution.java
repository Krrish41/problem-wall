class Solution {
    public String shortestPalindrome(String s) {
        String back = new StringBuilder(s).reverse().toString();
        String both = s + "#" + back;
        int[] border = new int[both.length()];
        for (int i = 1, k = 0; i < both.length(); i++) {
            while (k > 0 && both.charAt(i) != both.charAt(k)) k = border[k - 1];
            if (both.charAt(i) == both.charAt(k)) k++;
            border[i] = k;
        }
        int keep = border[both.length() - 1];       // palindrome at the front
        return back.substring(0, s.length() - keep) + s;
    }
}
