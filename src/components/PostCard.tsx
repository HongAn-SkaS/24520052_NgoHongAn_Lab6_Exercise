
import type { Post } from '../types/post'

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article aria-labelledby={`post-${post._id}`}>
      <header>
        <h3 id={`post-${post._id}`}>{post.username}</h3>
        <time dateTime={post.createdAt}>
          {new Date(post.createdAt).toLocaleString()}
        </time>
      </header>

      <p>{post.caption}</p>

      <figure>
        <img
          src={post.mediaUrl}
          alt={`Image shared by ${post.username}`}
          loading="lazy"
        />
      </figure>

      <footer>
        <p>Post ID: {post._id}</p>
      </footer>
    </article>
  )
}
