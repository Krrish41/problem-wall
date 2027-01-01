class Solution {
    public int distinctSubseqII(String s) {
        int mod = 1_000_000_007;
        long[] end = new long[26];          // how many end with this letter
        for (char c : s.toCharArray()) {
            long all = 1;                   // the letter alone
            for (long count : end) all += count;
            end[c - 'a'] = all % mod;
        }
        long sum = 0;
        for (long count : end) sum += count;
        return (int) (sum % mod);
    }
}
