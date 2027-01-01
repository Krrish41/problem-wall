class Solution {
    public int rangeBitwiseAnd(int left, int right) {
        int shift = 0;
        while (left != right) {             // cut off the last bit of both
            left >>= 1;
            right >>= 1;
            shift++;
        }
        return left << shift;
    }
}
