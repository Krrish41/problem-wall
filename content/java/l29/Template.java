class Template {
    static boolean isSet(int x, int place) {
        return (x >> place & 1) == 1;           // place 0 is the last bit
    }

    static int withoutLowest(int x) {
        return x & (x - 1);                     // 101100 becomes 101000
    }

    static int lowest(int x) {
        return x & -x;                          // 101100 becomes 000100
    }

    static int countOnes(int x) {
        int count = 0;
        for (; x != 0; x &= x - 1) count++;     // one round for each 1
        return count;
    }
}
