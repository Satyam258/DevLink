import { useState } from 'react';
import { TextField, Button, List, ListItem, ListItemText } from '@mui/material';
import API from '../services/api';
import { toast } from 'react-hot-toast';

const CommentBox = ({ postId }) => {
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      const res = await API.post(`/posts/${postId}/comments`, { text: comment });
      setComments((prev) => [...prev, res.data]); // add new comment to local state
      setComment('');
      toast.success('Comment added');
    } catch (err) {
      toast.error('Failed to add comment');
    }
  };

  return (
    <div className="mt-4">
      <form onSubmit={handleSubmit} className="flex gap-2 mb-2">
        <TextField
          label="Write a comment..."
          variant="outlined"
          size="small"
          fullWidth
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <Button type="submit" variant="contained" color="primary">
          Post
        </Button>
      </form>

      <List dense>
        {comments.map((c, idx) => (
          <ListItem key={idx}>
            <ListItemText primary={c.text} />
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default CommentBox;
