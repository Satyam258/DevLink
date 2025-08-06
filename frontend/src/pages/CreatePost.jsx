import { useState } from 'react';
import { TextField, Button, Paper, Typography, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import API from '../services/api';

const CreatePost = () => {
  const [form, setForm] = useState({ title: '', content: '', tags: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const postData = {
      title: form.title,
      content: form.content,
      tags: form.tags.split(',').map((tag) => tag.trim()), // convert to array
    };

    try {
      await API.post('/posts', postData);
      toast.success('Post created!');
      navigate('/');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to create post');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <Paper className="p-6 w-full max-w-2xl space-y-6">
        <Typography variant="h5" className="text-center">Create a New Post</Typography>

        <form onSubmit={handleSubmit} className="space-y-4">
          <TextField
            label="Title"
            name="title"
            fullWidth
            required
            value={form.title}
            onChange={handleChange}
          />
          <TextField
            label="Content"
            name="content"
            fullWidth
            multiline
            rows={6}
            required
            value={form.content}
            onChange={handleChange}
          />
          <TextField
            label="Tags (comma separated)"
            name="tags"
            fullWidth
            value={form.tags}
            onChange={handleChange}
          />

          <Button type="submit" variant="contained" color="primary" fullWidth>
            Submit Post
          </Button>
        </form>
      </Paper>
    </div>
  );
};

export default CreatePost;
