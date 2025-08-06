import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import API from '../services/api';
import { toast } from 'react-hot-toast';
import { Card, CardContent, Typography, IconButton, Divider } from '@mui/material';
import { FavoriteBorder, Share } from '@mui/icons-material';
import CommentBox from '../components/CommentBox';
import PostSkeleton from '../components/PostSkeleton';

const PostDetails = () => {
  const { id } = useParams(); // 🔍 get post ID from route
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchPost = async () => {
    try {
      const res = await API.get(`/posts/${id}`);
      setPost(res.data);
    } catch {
      toast.error('Failed to fetch post');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    try {
      await API.post(`/posts/${id}/like`);
      fetchPost(); // re-fetch to update like count
    } catch {
      toast.error('Failed to like');
    }
  };

  const handleShare = async () => {
    try {
      await API.post(`/posts/${id}/share`);
      toast.success('Post shared!');
      fetchPost();
    } catch {
      toast.error('Failed to share');
    }
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  if (loading) return <PostSkeleton />;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <Card className="shadow-md rounded-xl dark:bg-gray-900 dark:text-white">
        <CardContent>
          <Typography variant="body1" className="mb-3">
            {post.text}
          </Typography>

          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300">
            <IconButton onClick={handleLike} color="primary">
              <FavoriteBorder fontSize="small" />
            </IconButton>
            <IconButton onClick={handleShare} color="primary">
              <Share fontSize="small" />
            </IconButton>
          </div>

          <Divider className="my-4" />

          <Typography variant="h6" className="mb-2">
            Comments ({post.comments?.length || 0})
          </Typography>

          <div className="space-y-3">
            {post.comments?.map((comment, idx) => (
              <div
                key={idx}
                className="bg-gray-100 dark:bg-gray-800 p-2 rounded-md text-sm"
              >
                {comment.text}
              </div>
            ))}
          </div>

          <CommentBox postId={post._id} />
        </CardContent>
      </Card>
    </div>
  );
};

export default PostDetails;
