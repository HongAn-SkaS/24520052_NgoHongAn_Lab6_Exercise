
import type { Post } from '../types/post'

export function mergeIncomingPost(
  currentPosts: Post[],
  incomingPost: Post,
): Post[] {
  const existingIndex = currentPosts.findIndex(
    (post) => post._id === incomingPost._id,
  )

  if (existingIndex === -1) {
    return [incomingPost, ...currentPosts]
  }

  return currentPosts.map((post) =>
    post._id === incomingPost._id ? incomingPost : post,
  )
}
