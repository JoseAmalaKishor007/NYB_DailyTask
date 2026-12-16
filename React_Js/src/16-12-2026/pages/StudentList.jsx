import { Link } from "react-router-dom";

function StudentList() {
  const students = [
    { id: 1, name: "Arun", course: "React" },
    { id: 2, name: "Priya", course: "Java" },
    { id: 3, name: "Kumar", course: "JavaScript" }
  ];

  return (
    <div>
      <h1>Student List</h1>

      {students.map((student) => (
        <div className="card" key={student.id}>
          <h3>{student.name}</h3>

          <p>Course: {student.course}</p>

          <Link to={`/students/${student.id}`}>
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}

export default StudentList;