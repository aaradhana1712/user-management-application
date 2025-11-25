import { useState, useEffect } from 'react';
import UserList from '../components/UserList';
import UserForm from '../components/UserForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { fetchUsers, createUser, deleteUser } from '../utils/api';

const Home = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  // Fetch users on mount
  useEffect(() => {
    const loadUsers = async () => {
      setIsLoading(true);
      try {
        const data = await fetchUsers();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    loadUsers();
  }, []);

  // Handle create
  const handleCreate = async (userData) => {
    setIsLoading(true);
    try {
      const newUser = await createUser(userData);
      setUsers([...users, { ...newUser, id: Date.now() }]); // Simulate ID
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    setIsLoading(true);
    try {
      await deleteUser(id);
      setUsers(users.filter((user) => user.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="home">
      <button onClick={() => setShowForm(!showForm)}>Add New User</button>
      {showForm && <UserForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} isLoading={isLoading} />}
      {error && <ErrorMessage message={error} />}
      {isLoading && <LoadingSpinner />}
      <UserList users={users} onDelete={handleDelete} />
    </div>
  );
};

export default Home;