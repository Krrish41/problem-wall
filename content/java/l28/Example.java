import java.util.*;

class Example {
    // Tells after each letter which one is the first that came only once.
    private final int[] count = new int[26];
    private final Queue<Character> waiting = new ArrayDeque<>();

    void add(char letter) {
        count[letter - 'a']++;
        if (count[letter - 'a'] == 1) waiting.add(letter);
        while (!waiting.isEmpty() && count[waiting.peek() - 'a'] > 1) {
            waiting.poll();                     // it came twice
        }
    }

    // '-' if every letter came more than once.
    char first() {
        return waiting.isEmpty() ? '-' : waiting.peek();
    }
}
