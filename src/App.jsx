import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import UserDetail from './pages/UserDetail';
import './styles/App.css'; // We'll create this

function App() {
  return (
    <div className="app">
      <h1>User Management App</h1> {/* Global header */}
      <Routes>
        <Route path="/" element={<Home />} /> {/* Home view */}
        <Route path="/user/:id" element={<UserDetail />} /> {/* Detailed view */}
      </Routes>
    </div>
  );
}

export default App;