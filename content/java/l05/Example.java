class Example {
    private final int[] p;

    Example(int[] a) {
        p = new int[a.length + 1];
        for (int i = 0; i < a.length; i++) p[i + 1] = p[i] + a[i];
    }

    int sum(int i, int j) {
        return p[j + 1] - p[i];
    }
}
