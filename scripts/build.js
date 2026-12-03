import { cpSync, mkdirSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
for (const file of ['index.html', 'styles.css', 'app.js', 'calculator.js']) {
  cpSync(file, `dist/${file}`);
}
console.log('Build completed. Output is in the dist folder.');
