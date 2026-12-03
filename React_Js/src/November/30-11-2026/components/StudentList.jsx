function StudentList({ students, onDeleteStudent }) {

    return (
        <div>
            <h2>Student List</h2>

            {students.length === 0 ? (
                <p>No students available</p>
            ) : (

                students.map((student) => (

                    <div key={student.id}>

                        <h3>Name: {student.name}</h3>

                        <p>Course: {student.course}</p>

                        <button
                            onClick={() => onDeleteStudent(student.id)}
                        >
                            Delete
                        </button>

                        <hr />

                    </div>

                ))

            )}

        </div>
    );
}

export default StudentList;