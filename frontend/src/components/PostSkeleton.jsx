// src/components/PostSkeleton.jsx
import { Skeleton, Card, CardContent } from '@mui/material';

const PostSkeleton = () => (
  <Card className="mb-4 rounded-xl">
    <CardContent>
      <Skeleton variant="text" width="80%" height={30} />
      <Skeleton variant="rectangular" height={100} className="my-3 rounded-md" />
      <Skeleton variant="text" width="60%" />
    </CardContent>
  </Card>
);

export default PostSkeleton;
