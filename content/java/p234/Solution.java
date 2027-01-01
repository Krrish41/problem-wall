class Solution {
    public boolean isPalindrome(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {   // find the middle
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode back = null;
        while (slow != null) {                        // turn the second half
            ListNode next = slow.next;
            slow.next = back;
            back = slow;
            slow = next;
        }
        for (; back != null; back = back.next, head = head.next) {
            if (back.val != head.val) return false;
        }
        return true;
    }
}
