import express from 'express';
import { readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function sendPage(file, res) {
  try {
    const html = await readFile(path.join(__dirname, 'public', file), 'utf8');
    res.type('html').send(html);
  } catch (error) {
    console.error(error);
    res.status(500).send('Server error');
  }
}

app.get('/', (req, res) => sendPage('index.html', res));
app.get('/about', (req, res) => sendPage('about.html', res));
app.get('/contact', (req, res) => sendPage('contact.html', res));
app.use((req, res) => res.status(404).send('Page not found'));

app.listen(3000, () => console.log('Open http://localhost:3000'));
