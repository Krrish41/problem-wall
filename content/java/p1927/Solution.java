class Solution {
    public boolean sumGame(String num) {
        int n = num.length(), lead = 0;     // twice the left sum minus the right
        for (int i = 0; i < n; i++) {
            int side = i < n / 2 ? 1 : -1;
            char c = num.charAt(i);
            if (c == '?') lead += side * 9;
            else lead += side * 2 * (c - '0');
        }
        return lead != 0;
    }
}
