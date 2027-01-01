import java.util.*;

class Solution {
    public List<List<String>> partition(String s) {
        List<List<String>> found = new ArrayList<>();
        cut(s, 0, new ArrayList<>(), found);
        return found;
    }

    private void cut(String s, int from, List<String> pieces,
                     List<List<String>> found) {
        if (from == s.length()) {
            found.add(new ArrayList<>(pieces));
            return;
        }
        for (int end = from; end < s.length(); end++) {
            if (!palindrome(s, from, end)) continue;
            pieces.add(s.substring(from, end + 1));
            cut(s, end + 1, pieces, found);
            pieces.remove(pieces.size() - 1);
        }
    }

    private boolean palindrome(String s, int i, int j) {
        while (i < j) {
            if (s.charAt(i++) != s.charAt(j--)) return false;
        }
        return true;
    }
}
