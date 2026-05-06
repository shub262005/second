import { useState } from 'react';

function App() {
  const [student, setStudent] = useState({ name: '', age: '', grade: '' });
  const [studentsList, setStudentsList] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (student.name && student.age && student.grade) {
      setStudentsList([...studentsList, student]);
      setStudent({ name: '', age: '', grade: '' }); // Clear the form
    }
  };

  return (
    <div className="container">
      <h2>Student Data Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name: </label>
          <input
            type="text"
            name="name"
            value={student.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Age: </label>
          <input
            type="number"
            name="age"
            value={student.age}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Grade: </label>
          <input
            type="text"
            name="grade"
            value={student.grade}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>

      <h2>Student List</h2>
      {studentsList.length === 0 ? (
        <p className="empty-message">No students added yet.</p>
      ) : (
        <ul>
          {studentsList.map((s, index) => (
            <li key={index}>
              {s.name} - Age: {s.age}, Grade: {s.grade}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
