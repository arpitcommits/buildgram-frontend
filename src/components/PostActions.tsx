type Props = {
  isLiked: boolean;
  likeCount: number;
  onLike: () => void;

  isSaved: boolean;
  onSave: () => void;
};

function PostActions({
  isLiked,
  likeCount,
  onLike,

  isSaved,
  onSave,
}: Props) {
  return (
    <div>
      <button onClick={onLike}>
        {isLiked ? "❤️" : "🤍"}
      </button>

      <span>{likeCount} likes</span>

      <button onClick={onSave}>
        {isSaved ? "🔖" : "📑"}
      </button>
    </div>
  );
}

export default PostActions;