import java.math.BigInteger;
import java.util.*;

class Test {
    public static void main(String[] args) {
        Random r = new Random(940);
        for (int t = 0; t < 1500; t++) {
            StringBuilder text = new StringBuilder();
            int length = 1 + r.nextInt(10), letters = 1 + r.nextInt(4);
            for (int i = 0; i < length; i++) text.append((char) ('w' + r.nextInt(letters)));
            String s = text.toString();
            Set<String> all = new HashSet<>();
            for (int set = 1; set < 1 << length; set++) {
                StringBuilder one = new StringBuilder();
                for (int i = 0; i < length; i++) if ((set >> i & 1) == 1) one.append(s.charAt(i));
                all.add(one.toString());
            }
            Check.same(new Solution().distinctSubseqII(s), all.size(), s);
        }
        // Long words, with exact numbers and the modulo only at the end.
        for (int t = 0; t < 20; t++) {
            StringBuilder text = new StringBuilder();
            for (int i = 0; i < 2000; i++) text.append((char) ('a' + r.nextInt(26)));
            BigInteger count = BigInteger.ONE;              // with the empty text
            BigInteger[] before = new BigInteger[26];
            Arrays.fill(before, BigInteger.ZERO);
            for (char c : text.toString().toCharArray()) {
                BigInteger next = count.add(count).subtract(before[c - 'a']);
                before[c - 'a'] = count;
                count = next;
            }
            int want = count.subtract(BigInteger.ONE).mod(BigInteger.valueOf(1_000_000_007)).intValue();
            Check.same(new Solution().distinctSubseqII(text.toString()), want, "a word with 2000 letters");
        }
    }
}
