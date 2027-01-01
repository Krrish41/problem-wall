class Template {
    // Longest stretch with a sum up to limit. No negatives.
    static int longest(int[] a, int limit) {
        int left = 0, sum = 0, best = 0;
        for (int right = 0; right < a.length; right++) {
            sum += a[right];                 // take in
            while (sum > limit) {
                sum -= a[left++];            // let go
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}
