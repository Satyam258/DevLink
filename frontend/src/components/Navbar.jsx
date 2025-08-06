import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <AppBar position="static" color="default" className="shadow-md dark:bg-gray-900">
      <Toolbar className="flex justify-between">
        <Typography variant="h6" component={Link} to="/" className="no-underline text-black dark:text-white">
          DevLink
        </Typography>

        <Box className="flex items-center gap-4">
          <Button component={Link} to="/" color="primary" variant="text">
            Home
          </Button>

          {user && (
  <Button
    component={Link}
    to={`/profile/${user.id}`}  // ✅ Use user.id instead of user._id
    color="primary"
    variant="text"
  >
    My Profile
  </Button>

)}
<Button component={Link} to="/create" color="primary" variant="outlined">
  Create Post
</Button>



          <ThemeToggle />

          <Button color="error" onClick={handleLogout} variant="outlined">
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
