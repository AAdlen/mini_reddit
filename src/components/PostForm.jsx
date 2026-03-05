import React, { useState } from 'react'

function PostForm({onAddPost}) {

  const [content, setContent] = useState('')
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (content.trim() === '') return;
    const newPost = {
      id: Date.now(),
      title: title,
      content: content,
      author: author,
      date: new Date().toLocaleString(),
      upvotes: 0,
      downvotes: 0,
      comments: []
    }
    console.log(newPost)
    onAddPost(newPost);
    document.getElementById("post-form-title").value = '';
    document.getElementById("post-form-author").value = '';
    document.getElementById("post-form-content").value = '';
    setTitle(document.getElementById("post-form-title").value)
    setAuthor(document.getElementById("post-form-author").value)
    setContent(document.getElementById("post-form-content").value)
  }

  return (
    <form className='post-form' onSubmit={(event) => handleSubmit(event)}>
      <label className='post-form-title-label'>Title :</label>
      <input id='post-form-title' className='post-form-title' onChange={(event) => setTitle(event.target.value)} />
      <label className='post-form-author-label'>Author :</label>
      <input id='post-form-author' className='post-form-author' onChange={(event) => setAuthor(event.target.value)} />
      <label className='post-form-content-label'>Content :</label>
      <textarea
        id='post-form-content'
        className='post-form-content' onChange={(event) => setContent(event.target.value)}
        rows='10'
        ></textarea>
      <button className='post-form-submit' type='submit'>Submit !</button>
    </form>
  )
}

export default PostForm