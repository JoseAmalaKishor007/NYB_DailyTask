import { useState, useRef } from "react";

function StudentForm() {
  // Controlled component values
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Uncontrolled component
  const ageRef = useRef();

  // Dynamic fields
  const [skills, setSkills] = useState([""]);

  // Error messages
  const [errors, setErrors] = useState({});

  // Add a new skill field
  function addSkill() {
    setSkills([...skills, ""]);
  }

  // Update a skill field
  function updateSkill(index, value) {
    const updatedSkills = [...skills];

    updatedSkills[index] = value;

    setSkills(updatedSkills);
  }

  // Remove a skill field
  function removeSkill(index) {
    const updatedSkills = skills.filter(
      (skill, i) => i !== index
    );

    setSkills(updatedSkills);
  }

  // Form validation
  function validateForm() {
    let newErrors = {};

    if (name === "") {
      newErrors.name = "Name is required";
    }

    if (email === "") {
      newErrors.email = "Email is required";
    } else if (!email.includes("@") || !email.includes(".")) {
      newErrors.email = "Enter a valid email";
    }

    const age = ageRef.current.value;

    if (age === "") {
      newErrors.age = "Age is required";
    } else if (Number(age) < 18) {
      newErrors.age = "Age must be 18 or above";
    }

    if (skills.length === 0) {
      newErrors.skills = "Add at least one skill";
    } else {
      let hasEmptySkill = false;

      for (let i = 0; i < skills.length; i++) {
        if (skills[i] === "") {
          hasEmptySkill = true;
        }
      }

      if (hasEmptySkill) {
        newErrors.skills = "Please fill in all skill fields";
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      return true;
    }

    return false;
  }

  // Form submission
  function handleSubmit(event) {
    event.preventDefault();

    const isValid = validateForm();

    if (isValid) {
      const studentData = {
        name: name,
        email: email,
        age: ageRef.current.value,
        skills: skills
      };

      console.log("Student Details:", studentData);

      alert("Student Registered Successfully!");

      // Clear form
      setName("");
      setEmail("");
      ageRef.current.value = "";
      setSkills([""]);
      setErrors({});
    }
  }

  return (
    <div>
      <h2>Student Registration Form</h2>

      <form onSubmit={handleSubmit}>
        {/* Controlled Component */}
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
        />

        <p className="error">{errors.name}</p>

        <br />

        {/* Controlled Component */}
        <label>Email:</label>
        <input
          type="text"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
        />

        <p className="error">{errors.email}</p>

        <br />

        {/* Uncontrolled Component */}
        <label>Age:</label>
        <input
          type="number"
          ref={ageRef}
          placeholder="Enter your age"
        />

        <p className="error">{errors.age}</p>

        <br />

        {/* Dynamic Form Fields */}
        <h3>Skills</h3>

        {skills.map((skill, index) => (
          <div key={index}>
            <input
              type="text"
              value={skill}
              onChange={(event) =>
                updateSkill(index, event.target.value)
              }
              placeholder="Enter your skill"
            />

            <button
              type="button"
              onClick={() => removeSkill(index)}
            >
              Remove
            </button>
          </div>
        ))}

        <p className="error">{errors.skills}</p>

        <button type="button" onClick={addSkill}>
          Add Skill
        </button>

        <br /><br />

        <button type="submit">
          Register
        </button>
      </form>
    </div>
  );
}

export default StudentForm;