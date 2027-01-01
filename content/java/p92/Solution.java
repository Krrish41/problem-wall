class Solution {
    public ListNode reverseBetween(ListNode head, int left, int right) {
        ListNode dummy = new ListNode(0, head), before = dummy;
        for (int i = 1; i < left; i++) before = before.next;
        ListNode first = before.next;       // will be the last of the part
        for (int i = left; i < right; i++) {
            ListNode next = first.next;
            first.next = next.next;
            next.next = before.next;
            before.next = next;
        }
        return dummy.next;
    }
}
