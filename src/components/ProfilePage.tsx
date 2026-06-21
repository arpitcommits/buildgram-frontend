import { Link, useParams } from "react-router-dom";
import { posts } from "../mockData";

function ProfilePage() {
  const { username } = useParams();

  const userPosts = posts.filter(
    (post) => post.user.username === username
  );

  const user = userPosts[0]?.user;

  if (!user) {
    return <h2>User not found</h2>;
  }

  return (

    <div>
        <Link to="/">← Back to Feed</Link>
      <img
        src={user.avatarUrl}
        alt={user.username}
        width={120}
      />

      <h1>{user.username}</h1>

      <p>{user.bio}</p>

      <h2>Posts</h2>

      {userPosts.map((post) => (
        <div key={post.id}>
          <img
            src={post.imageUrl}
            alt={post.caption}
            width={300}
          />

          <p>{post.caption}</p>

          <p>❤️ {post.likes}</p>
        </div>
        
      ))}
    </div>
    
  );
}

export default ProfilePage;