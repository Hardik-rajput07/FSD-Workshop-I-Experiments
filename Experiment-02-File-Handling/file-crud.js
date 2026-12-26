const fs = require('fs/promises');

async function main() {
  try {
    // File: create, read, update, delete
    await fs.writeFile('notes.txt', 'FSD Workshop-I\n');
    console.log('File created.');

    console.log('Original content:');
    console.log(await fs.readFile('notes.txt', 'utf8'));

    await fs.appendFile('notes.txt', 'Learning Node.js file system module.\n');
    console.log('Updated content:');
    console.log(await fs.readFile('notes.txt', 'utf8'));

    await fs.unlink('notes.txt');
    console.log('File deleted.');

    // Directory: create, read, rename, delete
    await fs.mkdir('demo');
    console.log('Directory created.');
    console.log('Folder contents:', await fs.readdir('.'));

    await fs.rename('demo', 'demo-renamed');
    console.log('Directory renamed.');

    await fs.rmdir('demo-renamed');
    console.log('Directory deleted.');
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();