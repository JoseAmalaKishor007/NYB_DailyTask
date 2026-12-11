function UserList({ users }) {
  return (
    <div>
      <h2>User Details</h2>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user) => (
          <div className="user-card" key={user.id}>
            <h3>{user.name}</h3>

            <p>Username: {user.username}</p>

            <p>Email: {user.email}</p>

            <p>City: {user.address.city}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default UserList;