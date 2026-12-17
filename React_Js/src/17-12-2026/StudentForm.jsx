
import { useState, useRef } from "react";

function StudentForm() {

  // Controlled component values
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");

  // Dynamic skills
  const [skills, setSkills] = useState([""]);

  // Validation errors
  const [errors, setErrors] = useState({});

  // Uncontrolled component
  const collegeRef = useRef();

  // Handle dynamic skill change
  function handleSkillChange(index, value) {
    const updatedSkills = [...skills];

    updatedSkills[index] = value;

    setSkills(updatedSkills);
  }

  // Add new skill
  function addSkill() {
    setSkills([...skills, ""]);
  }

  // Remove skill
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
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (age === "") {
      newErrors.age = "Age is required";
    } else if (Number(age) < 18 || Number(age) > 60) {
      newErrors.age = "Age must be between 18 and 60";
    }

    if (password === "") {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters";
    }

    if (skills.some((skill) => skill === "")) {
      newErrors.skills = "Please enter all skills";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Form submission
  function handleSubmit(e) {

    e.preventDefault();

    const isValid = validateForm();

    if (isValid) {

      const studentData = {
        name: name,
        email: email,
        age: age,
        password: password,
        college: collegeRef.current.value,
        skills: skills
      };

      console.log("Student Details:", studentData);

      alert("Registration Successful!");

      // Clear form
      setName("");
      setEmail("");
      setAge("");
      setPassword("");
      setSkills([""]);
      setErrors({});

      collegeRef.current.value = "";
    }
  }

  return (
    <div className="form-container">

      <h2>Student Registration Form</h2>

      <form onSubmit={handleSubmit}>

        {/* Controlled Name */}
        <label>Name</label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />

        <p className="error">{errors.name}</p>


        {/* Controlled Email */}
        <label>Email</label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        <p className="error">{errors.email}</p>


        {/* Controlled Age */}
        <label>Age</label>

        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter your age"
        />

        <p className="error">{errors.age}</p>


        {/* Controlled Password */}
        <label>Password</label>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />

        <p className="error">{errors.password}</p>


        {/* Uncontrolled College */}
        <label>College Name</label>

        <input
          type="text"
          ref={collegeRef}
          placeholder="Enter college name"
        />


        {/* Dynamic Skills */}
        <label>Skills</label>

        {skills.map((skill, index) => (

          <div className="skill-row" key={index}>

            <input
              type="text"
              value={skill}
              onChange={(e) =>
                handleSkillChange(index, e.target.value)
              }
              placeholder="Enter skill"
            />

            <button
              type="button"
              onClick={() => removeSkill(index)}
              disabled={skills.length === 1}
            >
              Remove
            </button>

          </div>

        ))}

        <p className="error">{errors.skills}</p>

        <button type="button" onClick={addSkill}>
          Add Skill
        </button>


        {/* Submit */}
        <button type="submit">
          Register
        </button>

      </form>

    </div>
  );
}

export default StudentForm;
