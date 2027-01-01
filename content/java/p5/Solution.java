class Solution {
    public String longestPalindrome(String s) {
        int start = 0, best = 0;
        for (int i = 0; i < s.length(); i++) {
            int size = Math.max(grow(s, i, i), grow(s, i, i + 1));
            if (size > best) {
                best = size;
                start = i - (size - 1) / 2;
            }
        }
        return s.substring(start, start + best);
    }

    // How long is the palindrome that grows from these two places?
    private int grow(String s, int i, int j) {
        while (i >= 0 && j < s.length() && s.charAt(i) == s.charAt(j)) {
            i--;
            j++;
        }
        return j - i - 1;
    }
}
