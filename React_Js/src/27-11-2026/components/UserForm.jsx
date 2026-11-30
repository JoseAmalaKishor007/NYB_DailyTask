
import { useState } from "react";

function UserForm({ onAdd }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (name === "") {
            alert("Please enter name");
            return;
        }

        if (email === "") {
            alert("Please enter email");
            return;
        }

        onAdd({ name, email });

        setName("");
        setEmail("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add User</h2>

            <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <button type="submit">Add User</button>
        </form>
    );
}

export default UserForm;
