
import { PostSchema, type Post } from '../types/post'

export async function createPost(
  postData: FormData,
  signal?: AbortSignal,
): Promise<Post> {
  const response = await fetch('/api/posts', {
    method: 'POST',
    body: postData,
    signal,
  })

  if (!response.ok) {
    throw new Error(`Post creation failed: ${response.status}`)
  }

  const rawData: unknown = await response.json()
  const parsed = PostSchema.safeParse(rawData)

  if (!parsed.success) {
    throw new Error('Server returned an invalid post')
  }

  return parsed.data
}
