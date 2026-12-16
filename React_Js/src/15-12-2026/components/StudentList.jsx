import { memo } from "react";

function StudentList({ students, onDelete }) {
  console.log("StudentList rendered");

  return (
    <div>
      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No students available.</p>
      ) : (
        students.map((student) => (
          <div className="student-card" key={student.id}>
            <h3>{student.name}</h3>

            <p>Marks: {student.marks}</p>

            <button onClick={() => onDelete(student.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

// Optimize component using React.memo()
export default memo(StudentList);