import { Link } from "react-router-dom";

const UserTable = ({ users, setSelectedUser }) => {
  return (
    <div className="um-table-wrapper">
      <table className="um-table">
        <thead>
  <tr>
    <th>Name</th>
    <th>Email</th>
    <th>Phone</th>
    <th>Company</th>
    <th>City</th>
  </tr>
</thead>

        <tbody>
  {users.map((user) => (
    <tr
      key={user.id}
      onClick={() => setSelectedUser(user)}
      style={{ cursor: "pointer" }}
    >
      <td>
        <Link
          to={`/users/${user.id}`}
          className="um-user-link"
          onClick={(event) => event.stopPropagation()}
        >
          {user.name}
        </Link>
      </td>

      <td>{user.email}</td>
      <td>{user.phone}</td>
      <td>{user.company?.name}</td>
      <td>{user.address?.city}</td>
    </tr>
  ))}
</tbody>
      </table>
    </div>
  );
};

export default UserTable;