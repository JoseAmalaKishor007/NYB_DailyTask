
import { memo } from "react";

function UserList({ users, onDelete }) {

    console.log("UserList rendered");

    return (
        <div>
            <h2>User List</h2>

            {users.length === 0 ? (
                <p>No users available.</p>
            ) : (
                users.map((user) => (
                    <div key={user.id}>
                        <h3>{user.name}</h3>
                        <p>{user.email}</p>

                        <button onClick={() => onDelete(user.id)}>
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}

export default memo(UserList);
