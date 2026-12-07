import { memo } from "react";

function StudentList({ students, onAddStudent }) {

    console.log("StudentList rendered");

    return (
        <div>
            <h2>Student List</h2>

            {students.map((student) => (

                <div key={student.id}>

                    <h3>{student.name}</h3>

                    <p>Marks: {student.marks}</p>

                </div>

            ))}

            <button onClick={onAddStudent}>
                Add Student
            </button>

        </div>
    );
}

export default memo(StudentList);