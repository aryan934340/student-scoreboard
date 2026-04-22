import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Anupam", score: 78 },
    { id: 2, name: "Rahul", score: 35 },
    { id: 3, name: "Sneha", score: 92 },
    { id: 4, name: "Priya", score: 41 },
  ]);

  const updateScore = (id, newScore) => {
    const parsedScore = Number(newScore);

    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === id
          ? { ...student, score: isNaN(parsedScore) ? 0 : parsedScore }
          : student,
      ),
    );
  };

  const addStudent = (name, score) => {
    const trimmedName = name.trim();
    const parsedScore = Number(score);

    if (!trimmedName || isNaN(parsedScore)) return;

    const newStudent = {
      id: Date.now(),
      name: trimmedName,
      score: parsedScore,
    };

    setStudents((prevStudents) => [...prevStudents, newStudent]);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header title="Student Scoreboard Application" />

      <div className="w-[90%] max-w-6xl mx-auto py-8 grid gap-6">
        <AddStudentForm onAddStudent={addStudent} />
        <StudentTable students={students} onUpdateScore={updateScore} />
      </div>
    </div>
  );
}

export default App;
