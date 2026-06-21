type Comment = {
  id: string;
  text: string;
  user: {
    username: string;
  };
};

type Props = {
  comments: Comment[];
  inputText: string;
  onInputChange: (value: string) => void;
  onAddComment: () => void;
};

function PostComments({
  comments,
  inputText,
  onInputChange,
  onAddComment,
}: Props) {
  return (
    <div>
      {comments.map((comment) => (
        <p key={comment.id}>
          <strong>{comment.user.username}</strong>: {comment.text}
        </p>
      ))}

      <input
        type="text"
        placeholder="Add a comment..."
        value={inputText}
        onChange={(e) => onInputChange(e.target.value)}
      />

      <button onClick={onAddComment}>
        Add Comment
      </button>
    </div>
  );
}

export default PostComments;