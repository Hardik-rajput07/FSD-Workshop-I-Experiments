import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
app.use(express.json());

const Student = mongoose.model('Student', new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true, trim: true },
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 1 },
  branch: { type: String, required: true, trim: true }
}, { timestamps: true }));

// Run a route and report any error as a message
const handle = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (error) {
    const message = error.code === 11000 ? 'Roll number already exists' : error.message;
    res.status(400).json({ message });
  }
};

app.get('/api/students', handle(async (req, res) => {
  res.json(await Student.find().sort('rollNo'));
}));

app.post('/api/students', handle(async (req, res) => {
  res.status(201).json(await Student.create(req.body));
}));

app.put('/api/students/:id', handle(async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body,
    { returnDocument: 'after', runValidators: true });
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
}));

app.delete('/api/students/:id', handle(async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student deleted' });
}));

// Serve the built React app
const dir = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(dir, 'client', 'dist')));

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, (error) => {
      if (error) throw error;
      console.log(`App running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Connection failed:', error.message);
    process.exit(1);
  });
