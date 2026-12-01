// Builds the site and force-pushes dist/ to the gh-pages branch.
// Uses a throwaway git repo inside dist/, so the working tree and current branch are untouched.
import {execFileSync} from 'node:child_process'
import {existsSync, rmSync, writeFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const run = (cmd, args, cwd = root) => execFileSync(cmd, args, {cwd, stdio: 'inherit', shell: cmd === 'npm' && process.platform === 'win32'})
const out = (cmd, args, cwd = root) => execFileSync(cmd, args, {cwd, encoding: 'utf8'}).trim()

const remote = out('git', ['remote', 'get-url', 'origin'])

console.log('Building...')
run('npm', ['run', 'build'])

console.log('Preparing gh-pages commit...')
rmSync(join(dist, '.git'), {recursive: true, force: true})
writeFileSync(join(dist, '.nojekyll'), '')
run('git', ['init', '-q', '-b', 'gh-pages'], dist)
run('git', ['add', '--all'], dist)
run('git', ['commit', '-q', '-m', 'gh-pages deploy'], dist)

console.log(`Pushing to ${remote} (gh-pages)...`)
run('git', ['push', '--force', remote, 'gh-pages'], dist)

if (existsSync(dist)) rmSync(dist, {recursive: true, force: true})
console.log('Deployed. Check Settings > Pages that gh-pages is the source.')
