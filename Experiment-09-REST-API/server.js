import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';

const app = express();
app.use(express.json());

const Student = mongoose.model('Student', new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  age: { type: Number, required: true, min: 1 },
  branch: { type: String, required: true }
}, { timestamps: true }));

const handle = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

app.get('/', (req, res) => res.send('Student API is running'));

app.post('/students', handle(async (req, res) => {
  res.status(201).json(await Student.create(req.body));
}));

app.get('/students', handle(async (req, res) => {
  res.json(await Student.find());
}));

app.put('/students/:id', handle(async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body,
    { returnDocument: 'after', runValidators: true });
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
}));

app.delete('/students/:id', handle(async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json({ message: 'Student deleted' });
}));

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`API running on port ${PORT}`));
  })
  .catch((error) => console.error('Connection failed:', error.message));
