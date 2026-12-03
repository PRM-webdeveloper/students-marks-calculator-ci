import { execFileSync } from 'node:child_process';

const files = ['app.js', 'calculator.js', 'tests/calculator.test.js'];
for (const file of files) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}
console.log(`Syntax check passed for ${files.length} JavaScript files.`);
