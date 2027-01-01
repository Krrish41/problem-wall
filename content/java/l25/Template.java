class Template {
    // Each number once at most: can some of them add up to the target?
    static boolean once(int[] nums, int target) {
        boolean[] can = new boolean[target + 1];
        can[0] = true;                                  // take nothing
        for (int x : nums) {
            for (int sum = target; sum >= x; sum--) can[sum] |= can[sum - x];
        }
        return can[target];
    }

    // Each number as often as you like: only the direction changes.
    static boolean often(int[] nums, int target) {
        boolean[] can = new boolean[target + 1];
        can[0] = true;
        for (int x : nums) {
            for (int sum = x; sum <= target; sum++) can[sum] |= can[sum - x];
        }
        return can[target];
    }
}
