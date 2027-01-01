import java.util.Arrays;

class Solution {
    public boolean checkInclusion(String s1, String s2) {
        int[] want = new int[26], have = new int[26];
        for (char c : s1.toCharArray()) want[c - 'a']++;
        for (int i = 0; i < s2.length(); i++) {
            have[s2.charAt(i) - 'a']++;
            if (i >= s1.length()) have[s2.charAt(i - s1.length()) - 'a']--;
            if (Arrays.equals(want, have)) return true;
        }
        return false;
    }
}
