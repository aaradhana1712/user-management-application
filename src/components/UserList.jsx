import { Link } from 'react-router-dom';

const UserList = ({ users, onDelete }) => (
  <ul className="user-list">
    {users.map((user) => (
      <li key={user.id} className="user-item">
        <div>
          <strong>{user.name}</strong> - {user.email} - {user.phone}
        </div>
        <div>
          <Link to={`/user/${user.id}`}>View/Edit</Link>
          <button onClick={() => onDelete(user.id)}>Delete</button>
        </div>
      </li>
    ))}
  </ul>
);

export default UserList;