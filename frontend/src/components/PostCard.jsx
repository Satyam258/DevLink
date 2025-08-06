import { useState } from 'react';
import { Card, CardContent, Typography, IconButton, Chip, Stack } from '@mui/material';
import { Favorite, FavoriteBorder, Share } from '@mui/icons-material';
import CommentBox from './CommentBox';
import API from '../services/api';

const PostCard = ({ post }) => {
  const [liked, setLiked] = useState(post.likes?.includes(post.author?._id));
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);

  const handleLike = async () => {
    try {
      const res = await API.put(`/posts/${post._id}/like`);
      setLiked(res.data.liked);
      setLikesCount(res.data.likes.length);
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  return (
    <Card className="bg-white dark:bg-gray-800 text-black dark:text-white shadow-md">
      <CardContent>
        <Typography variant="h6">{post.title}</Typography>
        <Typography variant="body2" className="mb-2">{post.content}</Typography>

        <Stack direction="row" spacing={1} className="mb-2">
          {Array.isArray(post.tags) && post.tags.map((tag, idx) => (
            <Chip key={idx} label={`#${tag}`} size="small" />
          ))}
        </Stack>

        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <IconButton onClick={handleLike}>
              {liked ? <Favorite color="error" /> : <FavoriteBorder />}
            </IconButton>
            <Typography variant="caption">{likesCount}</Typography>

            <IconButton>
              <Share />
            </IconButton>
          </div>

          <Typography variant="caption">
            Posted by {post.author?.name || 'Anonymous'}
          </Typography>
        </div>

        {/* CommentBox (Optional) */}
        <CommentBox postId={post._id} />
      </CardContent>
    </Card>
  );
};

export default PostCard;
