class Example {
    // The nodes hold the digits of a number. Add 1 to it.
    static ListNode addOne(ListNode head) {
        ListNode last = Template.reverse(head);
        ListNode node = last;
        while (node.val == 9) {
            node.val = 0;                   // 9 + 1 = 10, carry 1
            if (node.next == null) node.next = new ListNode(0);
            node = node.next;
        }
        node.val++;
        return Template.reverse(last);
    }
}
