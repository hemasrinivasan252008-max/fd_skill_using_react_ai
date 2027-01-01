
function PostCard({ post, onView }) {
  return (
    <div>
      <img
        src={post.image}
        alt={post.title}
        width="200"
      />

      <h2>{post.title}</h2>

      <p>Author: {post.author}</p>

      <p>Category: {post.category}</p>

      <p>{post.description}</p>

      <button onClick={() => onView(post)}>
        View Post
      </button>

      <hr />
    </div>
  )
}

export default PostCard
