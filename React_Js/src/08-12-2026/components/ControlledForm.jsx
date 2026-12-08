import { useState } from "react";

function ControlledForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    alert("Name: " + name + "\nEmail: " + email);
  }

  return (
    <div>
      <h2>Controlled Component Example</h2>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <br /><br />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <br /><br />

        <button type="submit">Submit</button>
      </form>

      <p>Name: {name}</p>
      <p>Email: {email}</p>
    </div>
  );
}

export default ControlledForm;