import { useState } from "react";

function StudentForm({ onAddStudent }) {

    const [name, setName] = useState("");
    const [course, setCourse] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (name === "") {
            alert("Please enter student name");
            return;
        }

        if (course === "") {
            alert("Please enter course");
            return;
        }

        const student = {
            id: Date.now(),
            name: name,
            course: course
        };

        onAddStudent(student);

        setName("");
        setCourse("");
    }

    return (
        <div>
            <h2>Add Student</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Enter course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Add Student
                </button>

            </form>
        </div>
    );
}

export default StudentForm;