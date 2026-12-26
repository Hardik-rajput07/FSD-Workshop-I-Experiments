const http = require('http');

let students = [{ id: 1, name: 'Aarav', age: 20 }];

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

function readBody(req, res, callback) {
  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', () => {
    try {
      const { name, age } = JSON.parse(body);
      if (!name || !Number.isInteger(age)) throw new Error();
      callback({ name, age });
    } catch {
      send(res, 400, { message: 'Invalid data' });
    }
  });
}

const server = http.createServer((req, res) => {
  const match = req.url.match(/^\/students\/(\d+)$/);
  const index = match ? students.findIndex((s) => s.id === Number(match[1])) : -1;

  if (req.method === 'GET' && req.url === '/students') {
    send(res, 200, students);
  } else if (req.method === 'POST' && req.url === '/students') {
    readBody(req, res, (data) => {
      const student = { id: Date.now(), ...data };
      students.push(student);
      send(res, 201, student);
    });
  } else if (req.method === 'PUT' && match) {
    if (index === -1) return send(res, 404, { message: 'Student not found' });
    readBody(req, res, (data) => {
      students[index] = { id: students[index].id, ...data };
      send(res, 200, students[index]);
    });
  } else if (req.method === 'DELETE' && match) {
    if (index === -1) return send(res, 404, { message: 'Student not found' });
    students.splice(index, 1);
    send(res, 200, { message: 'Student deleted' });
  } else {
    send(res, 404, { message: 'Route not found' });
  }
});

server.listen(3000, () => console.log('Server running at http://localhost:3000'));
