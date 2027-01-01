import java.util.*;

class Test {
    public static void main(String[] args) {
        Example example = new Example();
        StringBuilder answers = new StringBuilder();
        for (char c : "pepae".toCharArray()) {
            example.add(c);
            answers.append(example.first());
        }
        Check.same(answers.toString(), "ppeea", "the example");
        Random r = new Random(28);
        for (int t = 0; t < 1000; t++) {
            Example stream = new Example();
            Template list = new Template();
            List<Integer> want = new ArrayList<>();
            String text = "";
            for (int i = 0; i < 15; i++) {
                char c = (char) ('a' + r.nextInt(8));
                text += c;
                stream.add(c);
                char first = '-';
                for (char x : text.toCharArray()) {
                    if (first == '-' && text.indexOf(x) == text.lastIndexOf(x)) first = x;
                }
                Check.same(stream.first(), first, text);

                int x = r.nextInt(10);
                Check.same(list.contains(x), want.contains(x), "contains " + x);
                Check.same(list.add(x), !want.contains(x), "add " + x);
                if (!want.contains(x)) want.add(x);
                int place = r.nextInt(want.size());
                Check.same(list.get(place), want.get(place), "place " + place);
            }
        }
    }
}
