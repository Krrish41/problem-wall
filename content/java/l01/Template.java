class Template {
    static boolean walk(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;       // one step
            fast = fast.next.next;  // two steps
            if (slow == fast) {
                return true;        // they met: a cycle
            }
        }
        return false;  // no cycle: slow is in the middle
    }
}
