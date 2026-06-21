import { useState } from "react";
import type { PostType } from "../types";

import PostHeader from "./PostHeader";
import PostImage from "./PostImage";
import PostActions from "./PostActions";
import PostComments from "./PostComments";

type Props = {
  post: PostType;
};

function Post({ post }: Props) {
    const [isLiked, setIsLiked] = useState(false);

    const [likeCount, setLikeCount] = useState(post.likes);

    const [comments, setComments] = useState(post.comments);

    const [inputText, setInputText] = useState("");

    const handleLike = () => {
  if (isLiked) {
    setLikeCount(likeCount - 1);
  } else {
    setLikeCount(likeCount + 1);
  }

  setIsLiked(!isLiked);
};
const [isSaved, setIsSaved] = useState(false);

const handleSave = () => {
  setIsSaved(!isSaved);
};
const handleAddComment = () => {
  if (!inputText.trim()) return;

  const newComment = {
    id: Date.now().toString(),
    user: post.user,
    text: inputText,
    timestamp: "Just now",
  };

  setComments([...comments, newComment]);

  setInputText("");
};
  return (
    <div className="post">
      <PostHeader username={post.user.username} />

      <PostImage imageUrl={post.imageUrl} />

      <p>{post.caption}</p>


     <PostActions
  isLiked={isLiked}
  likeCount={likeCount}
  onLike={handleLike}
  isSaved={isSaved}
  onSave={handleSave}
/>

      <PostComments
  comments={comments}
  inputText={inputText}
  onInputChange={setInputText}
  onAddComment={handleAddComment}
/>
    </div>
  );
}

export default Post;