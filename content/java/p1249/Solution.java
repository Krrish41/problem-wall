import java.util.*;

class Solution {
    public String minRemoveToMakeValid(String s) {
        char[] text = s.toCharArray();
        Deque<Integer> open = new ArrayDeque<>();
        for (int i = 0; i < text.length; i++) {
            if (text[i] == '(') open.push(i);
            if (text[i] == ')') {
                if (open.isEmpty()) text[i] = '*';    // nothing to close
                else open.pop();
            }
        }
        for (int i : open) text[i] = '*';             // never closed
        return new String(text).replace("*", "");
    }
}
