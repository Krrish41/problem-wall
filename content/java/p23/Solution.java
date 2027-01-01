import java.util.*;

class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        Queue<ListNode> fronts =
                new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val));
        for (ListNode head : lists) {
            if (head != null) fronts.add(head);
        }
        ListNode start = new ListNode(), last = start;
        while (!fronts.isEmpty()) {
            ListNode node = fronts.poll();
            last.next = node;
            last = node;
            if (node.next != null) fronts.add(node.next);
        }
        return start.next;
    }
}
