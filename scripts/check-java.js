// Compiles every piece of Java that the pages show and runs it against its tests.
// Use: node scripts/check-java.js [folder names, such as p61 l01]
// The JDK is taken from ../tools (beside the repo), from JAVA_HOME, or from the PATH.
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../', import.meta.url));
const java = join(repo, 'content', 'java');
const tools = join(repo, '..', 'tools');

function jdk(name) {
  const local = existsSync(tools) ? readdirSync(tools).filter((f) => f.startsWith('jdk-')).sort().at(-1) : null;
  const home = local ? join(tools, local) : process.env.JAVA_HOME;
  return home ? join(home, 'bin', name) : name;
}

const sources = (folder) => readdirSync(folder).filter((f) => f.endsWith('.java')).map((f) => join(folder, f));
const wanted = process.argv.slice(2);
const folders = readdirSync(java).filter((f) => f !== 'common' && (!wanted.length || wanted.includes(f)));
const failed = [];
const build = mkdtempSync(join(tmpdir(), 'problem-wall-java-'));

const run = (command, args, options = {}) => new Promise((done) => {
  execFile(command, args, { encoding: 'utf8', ...options }, (error, stdout, stderr) =>
    done({ ok: !error, text: `${stdout}${stderr}` || error?.message }));
});

async function check(name) {
  const out = join(build, name);
  let result = await run(jdk('javac'), ['-Xlint:all,-auxiliaryclass', '-Werror', '-d', out,
    ...sources(join(java, 'common')), ...sources(join(java, name))]);
  if (result.ok) result = await run(jdk('java'), ['-cp', out, 'Test'], { timeout: 60_000 });
  if (!result.ok) {
    failed.push(name);
    console.error(`${name} failed\n${result.text}`);
  }
}

// Four folders at a time.
const waiting = [...folders];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (waiting.length) await check(waiting.shift());
}));
rmSync(build, { recursive: true, force: true });

console.log(`${folders.length - failed.length} of ${folders.length} folders compiled and passed their tests.`);
process.exit(failed.length ? 1 : 0);
