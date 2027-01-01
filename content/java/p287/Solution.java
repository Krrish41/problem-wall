class Solution {
    public int findDuplicate(int[] nums) {
        int slow = 0, fast = 0;
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);
        for (int other = 0; other != slow; other = nums[other]) {
            slow = nums[slow];
        }
        return slow;
    }
}
