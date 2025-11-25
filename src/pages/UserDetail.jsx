import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import UserForm from '../components/UserForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { fetchUsers, updateUser } from '../utils/api';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Fetch user details
  useEffect(() => {
    const loadUser = async () => {
      setIsLoading(true);
      try {
        const users = await fetchUsers();
        const foundUser = users.find((u) => u.id === parseInt(id));
        if (!foundUser) throw new Error('User not found');
        setUser(foundUser);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    loadUser();
  }, [id]);

  // Handle update
  const handleUpdate = async (userData) => {
    setIsLoading(true);
    try {
      await updateUser(id, userData);
      setUser({ ...user, ...userData });
      setIsEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (error) return <ErrorMessage message={error} />;
  if (isLoading) return <LoadingSpinner />;
  if (!user) return <p>Loading...</p>;

  return (
    <div className="user-detail">
      <button onClick={() => navigate('/')}>Back to Home</button>
      {!isEditing ? (
        <div>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </div>
      ) : (
        <UserForm user={user} onSubmit={handleUpdate} onCancel={() => setIsEditing(false)} isLoading={isLoading} />
      )}
    </div>
  );
};

export default UserDetail;