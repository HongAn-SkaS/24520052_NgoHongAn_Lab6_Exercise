
import { describe, expect, it } from 'vitest'
import { mergeIncomingPost } from './postUtils'
import type { Post } from '../types/post'

const firstPost: Post = {
  _id: 'post-1',
  authorUid: 'user-1',
  username: 'Alice',
  caption: 'First post',
  mediaUrl: 'https://example.com/first.jpg',
  createdAt: '2026-01-01T10:00:00.000Z',
}

const secondPost: Post = {
  ...firstPost,
  _id: 'post-2',
  caption: 'Second post',
}

describe('mergeIncomingPost', () => {
  it('prepends a new post', () => {
    const result = mergeIncomingPost([firstPost], secondPost)

    expect(result).toEqual([secondPost, firstPost])
  })

  it('does not duplicate an existing post', () => {
    const result = mergeIncomingPost(
      [firstPost],
      firstPost,
    )

    expect(result).toHaveLength(1)
  })

  it('updates an existing post with the same ID', () => {
    const updatedPost = {
      ...firstPost,
      caption: 'Updated caption',
    }

    const result = mergeIncomingPost(
      [firstPost],
      updatedPost,
    )

    expect(result).toEqual([updatedPost])
  })

  it('does not mutate the original array', () => {
    const original = [firstPost]

    mergeIncomingPost(original, secondPost)

    expect(original).toEqual([firstPost])
  })
})
