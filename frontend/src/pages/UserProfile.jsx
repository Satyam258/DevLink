import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useParams } from 'react-router-dom';
import API from '../services/api';
import { TextField, Button, Paper, Typography } from '@mui/material';
import { toast } from 'react-hot-toast';

const UserProfile = () => {
  const { user } = useAuth();
  const { userId } = useParams();
  const [form, setForm] = useState({ email: '', bio: '' });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get(`/users/${userId}`);
        setForm({ email: res.data.email, bio: res.data.bio });
      } catch (err) {
        toast.error('Error loading profile');
      }
    };
    fetchProfile();
  }, [userId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/users/me/update-bio`, { bio: form.bio });
      toast.success('Profile updated');
    } catch (err) {
      toast.error('Update failed');
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 dark:bg-gray-900">
      <Paper className="p-6 w-full max-w-md">
        <Typography variant="h5" className="mb-4 text-center">
          Your Profile
        </Typography>
        <form onSubmit={handleSubmit} className="space-y-4">
          <TextField
            label="Email"
            name="email"
            fullWidth
            disabled
            value={form.email}
          />
          <TextField
            label="Bio"
            name="bio"
            fullWidth
            multiline
            rows={3}
            value={form.bio}
            onChange={handleChange}
          />
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Update Bio
          </Button>
        </form>
      </Paper>
    </div>
  );
};

export default UserProfile;
