import { useParams } from "react-router-dom";

function StudentDetails() {

    const { id } = useParams();

    const students = [
        { id: 1, name: "Ravi", course: "React" },
        { id: 2, name: "Priya", course: "JavaScript" },
        { id: 3, name: "Arjun", course: "Java" }
    ];

    const student = students.find(
        (item) => item.id === Number(id)
    );

    if (!student) {
        return <h2>Student Not Found</h2>;
    }

    return (
        <div>
            <h2>Student Details</h2>

            <p>ID: {student.id}</p>
            <p>Name: {student.name}</p>
            <p>Course: {student.course}</p>
        </div>
    );
}

export default StudentDetails;  