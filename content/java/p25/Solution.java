class Solution {
    public ListNode reverseKGroup(ListNode head, int k) {
        ListNode start = new ListNode(0, head);
        ListNode before = start;
        while (true) {
            ListNode last = before;
            for (int i = 0; i < k && last != null; i++) last = last.next;
            if (last == null) return start.next;     // fewer than k left
            ListNode first = before.next, after = last.next;
            ListNode prev = after;
            for (ListNode at = first; at != after; ) {
                ListNode next = at.next;
                at.next = prev;
                prev = at;
                at = next;
            }
            before.next = last;
            before = first;
        }
    }
}
