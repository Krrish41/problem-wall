import java.util.*;

class Solution {
    public int calculate(String s) {
        Deque<Integer> outside = new ArrayDeque<>();
        int sum = 0, sign = 1, number = 0;
        for (char c : s.toCharArray()) {
            if (Character.isDigit(c)) number = number * 10 + (c - '0');
            if (c == '+' || c == '-') {
                sum += sign * number;
                number = 0;
                sign = c == '+' ? 1 : -1;
            }
            if (c == '(') {
                outside.push(sum);
                outside.push(sign);
                sum = 0;
                sign = 1;
            }
            if (c == ')') {
                sum = outside.pop() * (sum + sign * number);
                sum += outside.pop();
                sign = 1;
                number = 0;
            }
        }
        return sum + sign * number;
    }
}
