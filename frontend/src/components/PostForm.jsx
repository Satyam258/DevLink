// src/components/PostForm.jsx
import { useState } from 'react';
import { TextField, Button, Paper } from '@mui/material';

const PostForm = ({ onSubmit }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSubmit({ text });
    setText('');
  };

  return (
    <Paper className="p-4 mb-6 shadow-sm dark:bg-gray-800">
      <form onSubmit={handleSubmit}>
        <TextField
          label="What's on your mind?"
          multiline
          fullWidth
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="mb-4"
          variant="outlined"
        />
        <Button type="submit" variant="contained" color="primary">
          Post
        </Button>
      </form>
    </Paper>
  );
};

export default PostForm;
