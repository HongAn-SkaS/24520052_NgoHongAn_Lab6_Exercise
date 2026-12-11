
import { PostCard } from './PostCard'
import { PostComposer } from './PostComposer'
import { useSocialFeed } from '../hooks/useSocialFeed'

export function SocialFeed() {
  const { posts, connectionEnabled, addPost } = useSocialFeed()

  return (
    <main>
      <header>
        <h1>Social Feed</h1>
        <p>
          Real-time connection:{' '}
          {connectionEnabled ? 'Configured' : 'Not configured'}
        </p>
      </header>

      <PostComposer onCreated={addPost} />

      <section aria-labelledby="feed-heading">
        <h2 id="feed-heading">Latest posts</h2>

        <output aria-live="polite">
          {posts.length} posts
        </output>

        {posts.length === 0 ? (
          <p>No posts available yet.</p>
        ) : (
          <section>
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </section>
        )}
      </section>
    </main>
  )
}
