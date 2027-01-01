class Solution {
    public String longestPrefix(String s) {
        int[] border = new int[s.length()];
        for (int i = 1, k = 0; i < s.length(); i++) {
            while (k > 0 && s.charAt(i) != s.charAt(k)) k = border[k - 1];
            if (s.charAt(i) == s.charAt(k)) k++;
            border[i] = k;
        }
        return s.substring(0, border[s.length() - 1]);
    }
}
