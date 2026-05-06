import { useState } from "react";
import StudentProfile from "./components/StudentProfile";
import "./App.css";
import alexa from "./assets/alexa.png";
function App() {
  const [students] = useState([
    {
      id: 1,
      name: "Alice Johnson",
      age: 20,
      grade: "Junior",
      major: "Computer Science",
      hobbies: ["Reading", "Coding", "Hiking"],
      image: "https://via.placeholder.com/150/FF6B6B/FFFFFF?text=AJ",
    },
    {
      id: 2,
      name: "Bob Smith",
      age: 19,
      grade: "Sophomore",
      major: "Mathematics",
      hobbies: ["Chess", "Music", "Photography"],
      image: "https://via.placeholder.com/150/4ECDC4/FFFFFF?text=BS",
    },
    {
      id: 3,
      name: "Charlie Brown",
      age: 21,
      grade: "Senior",
      major: "Physics",
      hobbies: ["Basketball", "Gaming", "Cooking"],
      image: "https://via.placeholder.com/150/45B7D1/FFFFFF?text=CB",
    },
    {
      id: 4,
      name: "Diana Prince",
      age: 20,
      grade: "Junior",
      major: "Biology",
      hobbies: ["Swimming", "Painting", "Volunteering"],
      image: "https://via.placeholder.com/150/F7DC6F/FFFFFF?text=DP",
    },
  ]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Profiles</h1>
        <p>Meet our amazing students!</p>
      </header>
      <div className="students-container">
        {students.map((student) => (
          <StudentProfile
            key={student.id}
            name={student.name}
            age={student.age}
            grade={student.grade}
            major={student.major}
            hobbies={student.hobbies}
            image={alexa}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
