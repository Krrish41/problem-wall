class Test {
    public static void main(String[] args) {
        Check.same(new Solution().hasCycle(null), false, "empty list");
        for (int n = 1; n <= 30; n++) {
            // back = -1 leaves the list open, every other value closes a loop there.
            for (int back = -1; back < n; back++) {
                ListNode[] a = new ListNode[n];
                for (int i = 0; i < n; i++) a[i] = new ListNode(1);
                for (int i = 0; i + 1 < n; i++) a[i].next = a[i + 1];
                if (back >= 0) a[n - 1].next = a[back];
                Check.same(new Solution().hasCycle(a[0]), back >= 0, "length " + n + ", back to " + back);
            }
        }
    }
}
