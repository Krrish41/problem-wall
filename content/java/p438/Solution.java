import java.util.*;

class Solution {
    public List<Integer> findAnagrams(String s, String p) {
        List<Integer> found = new ArrayList<>();
        int[] need = new int[26];
        for (char c : p.toCharArray()) need[c - 'a']++;
        int left = 0;
        for (int right = 0; right < s.length(); right++) {
            int in = s.charAt(right) - 'a';
            need[in]--;
            while (need[in] < 0) need[s.charAt(left++) - 'a']++;
            if (right - left + 1 == p.length()) found.add(left);
        }
        return found;
    }
}
