type Props = {
  imageUrl: string;
};

function PostImage({ imageUrl }: Props) {
  return (
    <img
      src={imageUrl}
      alt="post"
      width="300"
    />
  );
}

export default PostImage;