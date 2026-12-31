function PostCard({ post }) {
  return (
    <div>
      <img src={post.image} alt={post.title} width="200" />
      <h2>{post.title}</h2>
      <p>{post.author}</p>
      <p>{post.category}</p>
      <p>{post.description}</p>
    </div>
  )
}
export default PostCard