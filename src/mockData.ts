import type { User, PostType } from "./types";

const userAlex: User = {
  id: "user_1",
  username: "alex",
  avatarUrl: "https://i.pravatar.cc/150?img=1",
  bio: "MIT Student",
};

const userJohn: User = {
  id: "user_2",
  username: "john",
  avatarUrl: "https://i.pravatar.cc/150?img=2",
  bio: "React Developer",
};

export const posts: PostType[] = [
  {
    id: "post_1",
    user: userAlex,
    imageUrl: "https://picsum.photos/seed/post1/600/600",
    caption: "My first post",
    likes: 10,
    timestamp: "2 hours ago",
    comments: [
      {
        id: "comment_1",
        user: userJohn,
        text: "Awesome!",
        timestamp: "1 hour ago",
      },
    ],
  },
  {
    id: "post_2",
    user: userJohn,
    imageUrl: "https://picsum.photos/seed/post2/600/600",
    caption: "Nature",
    likes: 15,
    timestamp: "3 hours ago",
    comments: [],
  },
  {
    id: "post_3",
    user: userAlex,
    imageUrl: "https://picsum.photos/seed/post3/600/600",
    caption: "This view and a cigar",
    likes: 22,
    timestamp: "5 hours ago",
    comments: [
      {
        id: "comment_2",
        user: userJohn,
        text: "Looks good!",
        timestamp: "2 hours ago",
      },
    ],
  },
];