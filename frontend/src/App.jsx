import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Auth from './pages/Auth';
import UserProfile from './pages/UserProfile';
import PostDetails from './pages/PostDetails';
import Navbar from './components/Navbar';
import { useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';
import CreatePost from './pages/CreatePost';

const NotFound = () => <h1>404 Not Found</h1>;

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/auth" />;
};

const App = () => {
  return (
    <>
      <Toaster position="top-right" />
      <Navbar />
      <Routes>
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/posts/:id" element={<ProtectedRoute><PostDetails /></ProtectedRoute>} />
        <Route path="/profile/:userId" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
        <Route path="/create" element={<ProtectedRoute><CreatePost /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;
