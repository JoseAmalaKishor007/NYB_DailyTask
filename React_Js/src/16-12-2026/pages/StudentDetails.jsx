import { useParams } from "react-router-dom";

function StudentDetails() {
  // Get student ID from URL
  const { id } = useParams();

  const students = [
    { id: 1, name: "Arun", course: "React" },
    { id: 2, name: "Priya", course: "Java" },
    { id: 3, name: "Kumar", course: "JavaScript" }
  ];

  const student = students.find(
    (student) => student.id === Number(id)
  );

  if (!student) {
    return <h2>Student Not Found</h2>;
  }

  return (
    <div>
      <h1>Student Details</h1>

      <h3>Name: {student.name}</h3>

      <p>ID: {student.id}</p>

      <p>Course: {student.course}</p>
    </div>
  );
}

export default StudentDetails;