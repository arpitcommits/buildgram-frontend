import { Link } from "react-router-dom";

type Props = {
  username: string;
};

function PostHeader({ username }: Props) {
  return (
    <div>
      <Link to={`/profile/${username}`}>
        <h3>{username}</h3>
      </Link>
    </div>
  );
}

export default PostHeader;