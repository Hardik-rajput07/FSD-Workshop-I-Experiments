import { useEffect, useState } from 'react';

const API = '/api/students';
const empty = { rollNo: '', name: '', age: '', branch: '' };
const labels = { rollNo: 'Roll No', name: 'Name', age: 'Age', branch: 'Branch' };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  // Send a request and return the JSON reply
  async function request(url, method = 'GET', body) {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  }

  async function load() {
    try {
      setStudents(await request(API));
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => { load(); }, []);

  function reset() {
    setForm(empty);
    setEditId(null);
  }

  async function save(event) {
    event.preventDefault();
    try {
      const url = editId ? `${API}/${editId}` : API;
      await request(url, editId ? 'PUT' : 'POST', { ...form, age: Number(form.age) });
      setMessage(editId ? 'Student updated' : 'Student added');
      reset();
      load();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function edit(student) {
    const { rollNo, name, age, branch } = student;
    setForm({ rollNo, name, age, branch });
    setEditId(student._id);
  }

  async function remove(id) {
    if (!window.confirm('Delete this student?')) return;
    try {
      await request(`${API}/${id}`, 'DELETE');
      setMessage('Student deleted');
      reset();
      load();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main>
      <h1>Student Management System</h1>
      <form onSubmit={save}>
        {Object.keys(empty).map((key) => (
          <input
            key={key}
            type={key === 'age' ? 'number' : 'text'}
            min={key === 'age' ? 1 : undefined}
            placeholder={labels[key]}
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            required
          />
        ))}
        <button>{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>
      <p>{message}</p>
      <table>
        <thead>
          <tr>
            {Object.values(labels).map((label) => <th key={label}>{label}</th>)}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.rollNo}</td>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.branch}</td>
              <td>
                <button onClick={() => edit(s)}>Edit</button>
                <button onClick={() => remove(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
