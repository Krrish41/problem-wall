import java.util.*;

class Solution {
    private static final String[] KEYS = {
        "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"
    };

    public List<String> letterCombinations(String digits) {
        List<String> found = new ArrayList<>();
        if (!digits.isEmpty()) write(digits, new StringBuilder(), found);
        return found;
    }

    private void write(String digits, StringBuilder text, List<String> found) {
        if (text.length() == digits.length()) {
            found.add(text.toString());
            return;
        }
        String letters = KEYS[digits.charAt(text.length()) - '0'];
        for (char letter : letters.toCharArray()) {
            text.append(letter);
            write(digits, text, found);
            text.deleteCharAt(text.length() - 1);
        }
    }
}
