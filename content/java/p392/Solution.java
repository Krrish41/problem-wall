class Solution {
    public boolean isSubsequence(String s, String t) {
        int next = 0;                               // the letter of s we wait for
        for (int i = 0; i < t.length() && next < s.length(); i++) {
            if (t.charAt(i) == s.charAt(next)) next++;
        }
        return next == s.length();
    }
}
