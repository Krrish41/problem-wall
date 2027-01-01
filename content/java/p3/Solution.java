class Solution {
    public int lengthOfLongestSubstring(String s) {
        int[] after = new int[128];  // index after each character's last place
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char c = s.charAt(right);
            left = Math.max(left, after[c]);
            after[c] = right + 1;
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
