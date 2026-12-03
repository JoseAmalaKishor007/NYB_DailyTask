
function UserList({ users }) {

    return (
        <div>

            <h2>User List</h2>

            {users.length === 0 ? (
                <p>No users found</p>
            ) : (

                users.map((user) => (

                    <div key={user.id}>

                        <h3>{user.name}</h3>

                        <p>Email: {user.email}</p>

                        <p>City: {user.address.city}</p>

                        <hr />

                    </div>

                ))

            )}

        </div>
    );
}

export default UserList;
