import { Link } from "react-router-dom";

function StudentList() {

    const students = [
        { id: 1, name: "Ravi", course: "React" },
        { id: 2, name: "Priya", course: "JavaScript" },
        { id: 3, name: "Arjun", course: "Java" }
    ];

    return (
        <div>
            <h2>Student List</h2>

            {students.map((student) => (
                <div key={student.id}>
                    <h3>{student.name}</h3>
                    <p>{student.course}</p>

                    <Link to={`/students/${student.id}`}>
                        View Details
                    </Link>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default StudentList;