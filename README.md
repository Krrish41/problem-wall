# Problem Wall

Problem Wall gives you five LeetCode problems a day for 30 days, each day with a short lesson, and closes a ring when you have solved the five. It is for practising in Java: every problem has a timer, three hints and, afterwards, an explained solution. You solve on leetcode.com and tick the result here.

https://problem-wall.vercel.app

Problem Wall is not made or supported by LeetCode. The page opens a problem as a normal link and never types, submits or reads anything there.

![Today: the ring of the day beside the lesson and the five problems](docs/screenshots/today.jpg)

![Progress: charts for levels, dates, help, minutes and topics](docs/screenshots/progress.jpg)

The screenshots show made-up data.

## Using it

Start on a row opens the problem on LeetCode in a new tab and starts the timer. Hints come one at a time: a question, then the idea, then the steps. The solution opens when you tick Solved, or when you give up after 20 minutes on the timer.

A problem comes back if you needed a hint or the solution, after 3, 7 and 21 days, at most two a day. What you leave open comes first the next day. Missed days move the finish date instead of piling up, and you can set rest days or make a missed day up.

If you have solved problems already, sign in on LeetCode, open `leetcode.com/progress`, copy the table and paste it into the box under "I have solved some already". LeetCode has no official way to link an account and its terms forbid scraping, so pasting is the way. Single problems can be marked by hand.

Calendar shows the same ring on every day, Problems shows all 150 by topic, and Progress shows where you stand.

## Your data

Ticks and pasted rows stay in your browser's storage. Nothing is sent to a server. Clearing the site data removes them, so use "Save to a file" on the Progress page now and then; loading a file merges it with what is there.

## Run it yourself

You need Node.js 20 or newer. No packages are installed.

```text
npm run build
```

This writes the site into `dist/`. Serve that folder over http with any static host or server; opening the files directly does not work. `vercel.json` holds the settings for Vercel.

```text
npm test
npm run check:java
```

The first checks the rules, the paste reader and the study files. The second compiles and runs every piece of Java the pages show, with a JDK from `../tools/jdk-*`, `JAVA_HOME` or the `PATH`.

To add a day, add its five numbers to `content/plan.json`, write the files for new problems under `content/problems/`, `content/java/` and `content/lessons/` like the ones there, and run `node scripts/build-catalog.js <leetcode.json>`.

## Known problems

Progress is per browser: there is no sync between devices except the saved file. The site has one dark theme. It has been tried in Microsoft Edge on Windows, also at phone width, but not on a real phone.

## Sources and license

Number, title, level, address and topic tags come from [Zanger67/leetcode-question-data](https://github.com/Zanger67/leetcode-question-data), read on 1 January 2027. No problem text is copied from LeetCode. The code is under the [MIT License](LICENSE), the font Figtree under the [SIL Open Font License](public/fonts/figtree-OFL.txt).
