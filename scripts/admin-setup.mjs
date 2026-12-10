// Creates the admin password hash and session secret.
//   npm run admin:setup             -> asks for a password (typing is hidden)
//   npm run admin:setup -- --generate  -> makes a strong random password for you
// Prints the values to paste into Vercel (Project -> Settings -> Environment Variables)
// and writes them to .env.local (git-ignored) so the admin panel also works on this computer.
import crypto from 'node:crypto';
import fs from 'node:fs';
import readline from 'node:readline';
import { hashPassword } from '../api/_lib/auth.js';

const MIN = 12;

function ask(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(question)) rl.output.write(s); }; // hide typed characters
    rl.question(question, (answer) => { rl.close(); process.stdout.write('\n'); resolve(answer); });
  });
}

let password;
if (process.argv.includes('--generate')) {
  password = crypto.randomBytes(18).toString('base64url');
  console.log(`\nGenerated admin password (save it in a password manager):\n\n    ${password}\n`);
} else {
  password = await ask(`New admin password (at least ${MIN} characters): `);
  const again = await ask('Type it again: ');
  if (password !== again) { console.error('Passwords do not match.'); process.exit(1); }
}
if (password.length < MIN) { console.error(`Password must be at least ${MIN} characters.`); process.exit(1); }

const hash = hashPassword(password);
const secret = crypto.randomBytes(48).toString('base64url');

const envFile = '.env.local';
let env = fs.existsSync(envFile) ? fs.readFileSync(envFile, 'utf8') : '';
const set = (k, v) => {
  const line = `${k}=${v}`;
  env = new RegExp(`^${k}=.*$`, 'm').test(env) ? env.replace(new RegExp(`^${k}=.*$`, 'm'), line) : `${env}${env && !env.endsWith('\n') ? '\n' : ''}${line}\n`;
};
set('ADMIN_PASSWORD_HASH', hash);
set('SESSION_SECRET', secret);
fs.writeFileSync(envFile, env);

console.log(`Saved to ${envFile} for local testing.\n`);
console.log('Add these two in Vercel -> Project -> Settings -> Environment Variables (Production):\n');
console.log(`ADMIN_PASSWORD_HASH=${hash}`);
console.log(`SESSION_SECRET=${secret}\n`);
console.log('Changing either value later logs out every admin session.');
