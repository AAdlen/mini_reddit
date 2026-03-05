import { useState } from 'react'
import './App.css'
import PostList from './components/PostList'
import PostForm from './components/PostForm'

function App() {

  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "HeLp ! Youtube videos won't load",
      content: "When i click on a video on youtube, the screen is just black and nothing loads!! I can't even get rickrolled properly now !!",
      author: "Adlen",
      date: new Date().toLocaleString(),
      upvotes: 2,
      downvotes: 5,
      comments: [
        {
          id:1,
          author: "Adlen",
          content:"Just swap to linux brochacho",
          date: new Date().toLocaleString(),
          upvotes: 9,
          downvotes: 7,
        },
        {
          id:2,
          author: "Draven",
          content:"Idk seems like a skill issue to me.",
          date: new Date().toLocaleString(),
          upvotes: 1,
          downvotes: 4,
        }
      ]
    },
    {
      id: 2,
      title: "Macron is farming aura once again",
      content: "First the sunglasses, now the military threats, we need to stop macron from aura farming !!!",
      author: "Trump",
      date: new Date().toLocaleString(),
      upvotes: 1,
      downvotes: 55,
      comments: []
    }
  ])

  const addPost = (newPost) => {
    setPosts([newPost, ...posts])
  }

  const upvotePost = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId ? {...post, upvotes: post.upvotes + 1 } : post
    ))
  }

  const downvotePost = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId ? {...post, downvotes: post.downvotes + 1 } : post 
    ))
  }

  const deletePost = (postId) => {
    setPosts(posts.filter(post => post.id !== postId))
  }

  return (
    <>
      <PostForm
      onAddPost={addPost}
      />
      <PostList
        posts={posts}
        onUpvote={upvotePost}
        onDownvote={downvotePost}
        onDelete={deletePost}
      />
    </>
  )
}

export default App
