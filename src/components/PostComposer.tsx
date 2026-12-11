
import { useId, useState, type FormEvent } from 'react'
import { createPost } from '../services/postService'

import type { Post } from '../types/post'

interface PostComposerProps {
  onCreated: (post: Post) => void
}

export function PostComposer({ onCreated }: PostComposerProps) {
  const captionId = useId()
  const mediaId = useId()

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)
    const file = formData.get('media')

    if (!(file instanceof File) || file.size === 0) {
      setError('Please select an image.')
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      const createdPost = await createPost(formData)
form.reset()
onCreated(createdPost)
    } catch {
      setError('Unable to publish your post. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section aria-labelledby="composer-heading">
      <h2 id="composer-heading">Create a post</h2>

      <form onSubmit={handleSubmit}>
        <section>
          <label htmlFor={captionId}>Caption</label>
          <textarea
            id={captionId}
            name="caption"
            rows={3}
            maxLength={500}
            placeholder="Share something..."
            required
          />
        </section>

        <section>
          <label htmlFor={mediaId}>Image</label>
          <input
            id={mediaId}
            name="media"
            type="file"
            accept="image/*"
            required
          />
        </section>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Publishing...' : 'Publish post'}
        </button>
      </form>
    </section>
  )
}
