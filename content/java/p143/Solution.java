class Solution {
    public void reorderList(ListNode head) {
        ListNode slow = head, fast = head;
        while (fast.next != null && fast.next.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        ListNode back = null, node = slow.next;
        slow.next = null;                   // cut the list in two
        while (node != null) {              // turn the second half round
            ListNode next = node.next;
            node.next = back;
            back = node;
            node = next;
        }
        ListNode front = head;
        while (back != null) {              // weave both halves together
            ListNode a = front.next, b = back.next;
            front.next = back;
            back.next = a;
            front = a;
            back = b;
        }
    }
}
