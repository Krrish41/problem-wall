import java.util.*;

class Solution {
    public int evalRPN(String[] tokens) {
        Deque<Integer> stack = new ArrayDeque<>();
        for (String token : tokens) {
            if ("+-*/".contains(token)) {
                int right = stack.pop(), left = stack.pop();
                stack.push(switch (token) {
                    case "+" -> left + right;
                    case "-" -> left - right;
                    case "*" -> left * right;
                    default -> left / right;
                });
            } else {
                stack.push(Integer.parseInt(token));
            }
        }
        return stack.pop();
    }
}
