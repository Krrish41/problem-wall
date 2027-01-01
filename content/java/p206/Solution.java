class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode previous = null;
        while (head != null) {
            ListNode next = head.next;   // save the rest
            head.next = previous;        // turn the arrow
            previous = head;
            head = next;
        }
        return previous;
    }
}
