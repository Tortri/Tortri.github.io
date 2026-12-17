// Usage: node games-backend/tools/hash-password.mjs 'the-password'
// Prints a PBKDF2 hash for ADMIN_HASH in wrangler.toml (same format the Worker uses).
import { pbkdf2Sync, randomBytes } from 'node:crypto';

const pw = process.argv[2];
if (!pw) { console.error("Usage: node hash-password.mjs 'password'"); process.exit(1); }
const ITER = 100000;
const salt = randomBytes(16);
const hash = pbkdf2Sync(pw, salt, ITER, 32, 'sha256');
console.log(`pbkdf2$${ITER}$${salt.toString('base64')}$${hash.toString('base64')}`);
