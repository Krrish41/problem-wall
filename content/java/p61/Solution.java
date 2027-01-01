class Solution {
    public ListNode rotateRight(ListNode head, int k) {
        if (head == null) return null;
        int n = 1;
        ListNode tail = head;
        while (tail.next != null) {
            tail = tail.next;
            n++;
        }
        tail.next = head;              // the list is now a ring
        ListNode cut = head;
        for (int i = 1; i < n - k % n; i++) cut = cut.next;
        ListNode start = cut.next;
        cut.next = null;               // open the ring again
        return start;
    }
}
