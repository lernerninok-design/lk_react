import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const backend = spawn(process.execPath, ['server/index.mjs'], { cwd: root, stdio: 'inherit' });
let frontend;
let stopping = false;

function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  backend.kill('SIGTERM');
  frontend?.kill('SIGTERM');
  process.exitCode = code;
}
process.on('SIGINT', () => stop());
process.on('SIGTERM', () => stop());
backend.on('exit', code => stop(code || 1));

let ready = false;
for (let attempt = 0; attempt < 50; attempt++) {
  try {
    const response = await fetch('http://127.0.0.1:3001/api/health');
    if (response.ok) { ready = true; break; }
  } catch { /* Wait for the local backend to start. */ }
  await new Promise(resolve => setTimeout(resolve, 100));
}
if (!ready) {
  console.error('Backend did not start on 127.0.0.1:3001');
  stop(1);
} else {
  frontend = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5173', '--strictPort'], { cwd: root, stdio: 'inherit' });
  frontend.on('exit', code => stop(code || 0));
}
