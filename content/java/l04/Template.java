class Template {
    // Indexes of two numbers of a sorted array that add up to target.
    static int[] pair(int[] a, int target) {
        int left = 0, right = a.length - 1;
        while (left < right) {
            int sum = a[left] + a[right];
            if (sum == target) {
                return new int[] {left, right};
            }
            if (sum < target) {
                left++;     // a[left] is too small for any partner
            } else {
                right--;    // a[right] is too large for any partner
            }
        }
        return null;
    }
}
