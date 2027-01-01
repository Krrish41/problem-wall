class Template {
    // Turns the whole list round and returns the new first node.
    static ListNode reverse(ListNode head) {
        ListNode done = null;
        while (head != null) {
            ListNode next = head.next;      // save it first
            head.next = done;
            done = head;
            head = next;
        }
        return done;
    }

    // The last node of the first half. With 5 nodes it is number 3.
    static ListNode middle(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }
}
