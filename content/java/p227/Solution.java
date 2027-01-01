import java.util.*;

class Solution {
    public int calculate(String s) {
        Deque<Integer> terms = new ArrayDeque<>();
        int n = 0;
        char op = '+';
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isDigit(c)) n = n * 10 + (c - '0');
            if ((!Character.isDigit(c) && c != ' ') || i == s.length() - 1) {
                if (op == '+') terms.push(n);
                else if (op == '-') terms.push(-n);
                else if (op == '*') terms.push(terms.pop() * n);
                else terms.push(terms.pop() / n);
                op = c;
                n = 0;
            }
        }
        int sum = 0;
        for (int term : terms) sum += term;
        return sum;
    }
}
