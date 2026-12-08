import { useRef } from "react";

function UncontrolledForm() {
  const nameRef = useRef();

  function handleSubmit(event) {
    event.preventDefault();

    alert("Name: " + nameRef.current.value);
  }

  return (
    <div>
      <h2>Uncontrolled Component Example</h2>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>

        <input
          type="text"
          ref={nameRef}
          placeholder="Enter your name"
        />

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default UncontrolledForm;