class Example {
    static int unique(int[] a) {
        int write = 0;
        for (int x : a) {
            if (write == 0 || a[write - 1] != x) {
                a[write++] = x;
            }
        }
        return write;
    }
}
