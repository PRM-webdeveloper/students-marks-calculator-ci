import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const mimeTypes = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = createServer(async (request, response) => {
  const requestedPath = request.url === '/' ? '/index.html' : request.url;
  try {
    const data = await readFile(join(process.cwd(), requestedPath));
    response.writeHead(200, { 'Content-Type': mimeTypes[extname(requestedPath)] || 'application/octet-stream' });
    response.end(data);
  } catch {
    response.writeHead(404);
    response.end('Not found');
  }
});
server.listen(5173, () => console.log('Open http://localhost:5173'));
