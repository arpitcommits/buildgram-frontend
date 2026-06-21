import { posts } from "../mockData";
import Post from "./Post";

function Feed() {
  return (
    <div>
      <h2>Feed</h2>

      {posts.map((post) => (
        <Post
          key={post.id}
          post={post}
        />
      ))}
    </div>
  );
}

export default Feed;