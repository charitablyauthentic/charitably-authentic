#!/usr/bin/env node
/**
 * Publish the site to GitHub from this computer, as the project's GitHub account.
 *
 * Usage:  npm run ship -- [--repo charitably-authentic] [--message "Add story S0001"] [--skip-verify]
 *
 * Needs: git, Node 22, and the GitHub CLI (`gh`) signed in as the PROJECT account:
 *   gh auth login --web        (pick the project account in the browser)
 *   gh auth switch             (if more than one account is signed in)
 *
 * First run: creates a PUBLIC repo, pushes, and turns on GitHub Pages (Actions build).
 * Later runs: commits any changes and pushes; the deploy workflow does the rest.
 *
 * Commits are authored as the site name with the account's GitHub no-reply email,
 * so no personal name or address is ever recorded in the public history.
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout, argv, exit, platform } from 'node:process';

const AUTHOR_NAME = 'Charitably Authentic';

function parseArgs(args) {
  const opts = {
    repo: 'charitably-authentic',
    message: 'Update site',
    skipVerify: false,
    yes: false,
  };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--repo') opts.repo = args[++i];
    else if (a === '--message' || a === '-m') opts.message = args[++i];
    else if (a === '--skip-verify') opts.skipVerify = true;
    else if (a === '--yes' || a === '-y') opts.yes = true;
    else throw new Error(`Unknown option: ${a}`);
  }
  if (!opts.repo || !/^[A-Za-z0-9._-]+$/.test(opts.repo)) throw new Error('Invalid --repo name');
  if (!opts.message) throw new Error('Empty --message');
  return opts;
}

/** Run a command and return trimmed stdout. Arguments are passed as an array, never through a shell. */
function run(cmd, args, { inherit = false, allowFail = false } = {}) {
  try {
    const out = execFileSync(cmd, args, {
      encoding: 'utf8',
      stdio: inherit ? 'inherit' : ['ignore', 'pipe', 'pipe'],
      shell: platform === 'win32' && cmd === 'npm',
    });
    return (out ?? '').trim();
  } catch (err) {
    if (allowFail) return null;
    throw new Error(`Command failed: ${cmd} ${args.join(' ')}\n${err.stderr ?? err.message}`, {
      cause: err,
    });
  }
}

async function confirm(question) {
  const rl = createInterface({ input: stdin, output: stdout });
  const answer = await rl.question(`${question} [y/N] `);
  rl.close();
  return answer.trim().toLowerCase() === 'y';
}

async function main() {
  const opts = parseArgs(argv.slice(2));

  for (const [cmd, hint] of [
    ['git', 'Install Git: https://git-scm.com/downloads'],
    ['gh', 'Install GitHub CLI: https://cli.github.com'],
  ]) {
    if (run(cmd, ['--version'], { allowFail: true }) === null)
      throw new Error(`${cmd} not found. ${hint}`);
  }

  const login = run('gh', ['api', 'user', '--jq', '.login'], { allowFail: true });
  if (!login) throw new Error('GitHub CLI is not signed in. Run: gh auth login --web');
  const id = run('gh', ['api', 'user', '--jq', '.id']);
  const noreply = `${id}+${login}@users.noreply.github.com`;
  const fullRepo = `${login}/${opts.repo}`;

  console.log(`\nGitHub account in use: ${login}`);
  console.log(`Repository:            https://github.com/${fullRepo} (public)`);
  console.log(`Commit author:         ${AUTHOR_NAME} <${noreply}>\n`);
  if (!opts.yes && !(await confirm('Is this the PROJECT account, and OK to publish?'))) {
    console.log('Stopped. To change account: gh auth switch');
    exit(1);
  }

  if (!existsSync('.git')) {
    run('git', ['init', '-b', 'main']);
    console.log('Initialised a new git repository.');
  }
  // Repo-local identity overrides any global name/email on this computer.
  run('git', ['config', 'user.name', AUTHOR_NAME]);
  run('git', ['config', 'user.email', noreply]);

  if (!opts.skipVerify) {
    console.log('Running checks (format, lint, types, tests, build)...');
    if (!existsSync('node_modules')) run('npm', ['ci'], { inherit: true });
    run('npm', ['run', 'verify'], { inherit: true });
  }

  run('git', ['add', '-A']);
  const staged = run('git', ['diff', '--cached', '--name-only']);
  if (staged) {
    run('git', ['commit', '-m', opts.message]);
    console.log(`Committed ${staged.split('\n').length} file(s).`);
  } else {
    console.log('No changes to commit.');
  }

  const hasOrigin = run('git', ['remote', 'get-url', 'origin'], { allowFail: true });
  if (!hasOrigin) {
    const exists = run('gh', ['repo', 'view', fullRepo, '--json', 'name'], { allowFail: true });
    if (exists) {
      run('git', ['remote', 'add', 'origin', `https://github.com/${fullRepo}.git`]);
    } else {
      console.log(`Creating public repo ${fullRepo}...`);
      run('gh', ['repo', 'create', fullRepo, '--public', '--source', '.', '--remote', 'origin']);
    }
  }

  run('gh', ['auth', 'setup-git']);
  run('git', ['push', '-u', 'origin', 'main'], { inherit: true });

  const pages = run('gh', ['api', `repos/${fullRepo}/pages`], { allowFail: true });
  if (!pages) {
    console.log('Turning on GitHub Pages (build from GitHub Actions)...');
    run('gh', ['api', '-X', 'POST', `repos/${fullRepo}/pages`, '-f', 'build_type=workflow']);
    // The push above may have run the deploy before Pages existed; run it again now.
    run('gh', ['workflow', 'run', 'deploy.yml', '--repo', fullRepo, '--ref', 'main'], {
      allowFail: true,
    });
  }

  const url =
    opts.repo.toLowerCase() === `${login.toLowerCase()}.github.io`
      ? `https://${login.toLowerCase()}.github.io/`
      : `https://${login.toLowerCase()}.github.io/${opts.repo}/`;
  console.log(`\nDone. The site deploys in a minute or two: ${url}`);
  console.log(`Deploy progress: https://github.com/${fullRepo}/actions`);
}

main().catch((err) => {
  console.error(`\nError: ${err.message}`);
  exit(1);
});
