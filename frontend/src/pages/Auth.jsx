import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, Paper, Typography, Link } from '@mui/material';
import API from '../services/api';
import { toast } from 'react-hot-toast';

const Auth = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [isLogin, setIsLogin] = useState(true); // 🔁 Toggle
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = isLogin ? '/auth/login' : '/auth/register';

    try {
      const res = await API.post(endpoint, form);
      login(res.data.token, res.data.user); // Save JWT
      toast.success(isLogin ? 'Logged in!' : 'Registered & logged in!');
      navigate('/');
    } catch (error) {
      const msg = error?.response?.data?.message || 'Something went wrong';
      toast.error(msg);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
      <Paper className="p-6 w-full max-w-md shadow-lg">
        <Typography variant="h5" className="mb-4 text-center">
          {isLogin ? 'Login to DevLink' : 'Register for DevLink'}
        </Typography>

        <form onSubmit={handleSubmit} className="space-y-4">
          <TextField
            label="Email"
            name="email"
            type="email"
            fullWidth
            required
            value={form.email}
            onChange={handleChange}
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            fullWidth
            required
            value={form.password}
            onChange={handleChange}
          />
          <Button type="submit" variant="contained" color="primary" fullWidth>
            {isLogin ? 'Login' : 'Register'}
          </Button>
        </form>

        <Typography className="mt-4 text-center" variant="body2">
          {isLogin ? 'Don\'t have an account?' : 'Already have an account?'}{' '}
          <Link
            component="button"
            variant="body2"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? 'Register' : 'Login'}
          </Link>
        </Typography>
      </Paper>
    </div>
  );
};

export default Auth;
