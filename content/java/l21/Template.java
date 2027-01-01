// In your own solution give this class the name UnionFind.
class Template {
    private final int[] parent, size;
    int groups;

    Template(int n) {
        parent = new int[n];
        size = new int[n];
        groups = n;
        for (int i = 0; i < n; i++) {
            parent[i] = i;                  // everyone leads a group of one
            size[i] = 1;
        }
    }

    int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];  // skip one, the way gets shorter
            x = parent[x];
        }
        return x;
    }

    // Joins the groups of a and b. false if it was one group before.
    boolean join(int a, int b) {
        int large = find(a), small = find(b);
        if (large == small) return false;
        if (size[large] < size[small]) {
            int t = large;
            large = small;
            small = t;
        }
        parent[small] = large;
        size[large] += size[small];
        groups--;
        return true;
    }
}
