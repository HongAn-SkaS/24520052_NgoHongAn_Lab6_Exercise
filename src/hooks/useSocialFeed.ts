
import { useCallback, useEffect, useState } from 'react'
import Pusher from 'pusher-js'

import { PostSchema, type Post } from '../types/post'
import { mergeIncomingPost } from '../services/postUtils'

interface UseSocialFeedResult {
  posts: Post[]
  connectionEnabled: boolean
  addPost: (post: Post) => void
}

export function useSocialFeed(
  initialPosts: Post[] = [],
): UseSocialFeedResult {
  const [posts, setPosts] = useState<Post[]>(initialPosts)

  const pusherKey = import.meta.env.VITE_PUSHER_KEY
  const pusherCluster = import.meta.env.VITE_PUSHER_CLUSTER

  const addPost = useCallback((post: Post) => {
    setPosts((currentPosts) =>
      mergeIncomingPost(currentPosts, post),
    )
  }, [])

  useEffect(() => {
    if (!pusherKey || !pusherCluster) {
      return
    }

    const pusher = new Pusher(pusherKey, {
      cluster: pusherCluster,
    })

    const channel = pusher.subscribe('posts')

    function handleInserted(rawDocument: unknown) {
      const parsed = PostSchema.safeParse(rawDocument)

      if (!parsed.success) {
        return
      }

      setPosts((currentPosts) =>
        mergeIncomingPost(currentPosts, parsed.data),
      )
    }

    channel.bind('inserted', handleInserted)

    return () => {
      channel.unbind_all()
      pusher.unsubscribe('posts')
      pusher.disconnect()
    }
  }, [pusherKey, pusherCluster])

  return {
    posts,
    connectionEnabled: Boolean(pusherKey && pusherCluster),
    addPost,
  }
}
