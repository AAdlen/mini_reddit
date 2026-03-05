import React, { useState } from 'react'
import CommentForm from './CommentForm'
import CommentList from './CommentList';

function Post({ post, onUpvote, onDownvote, onDelete }) {


  const [comments, setComments] = useState(post.comments);


  const addComment = (newComment) => {
    setComments([newComment, ...comments])
  }

  const upvoteComment = (commentId) => {
    setComments(comments.map(comment =>
      comment.id === commentId ? { ...comment, upvotes: comment.upvotes + 1 } : comment
    ))
  }

  const downvoteComment = (commentId) => {
    setComments(comments.map(comment =>
      comment.id === commentId ? { ...comment, downvotes: comment.downvotes + 1 } : comment
    ))
  }

  const deleteComment = (commentId) => {
    setComments(comments.filter(comment => comment.id !== commentId))
  }

  return (
    <div className="post" id={post.id}>
      <h1 className="post-title">{post.title}</h1>
      <p className='post-author'>{"@"+post.author}</p>
      <p className="post-content">{post.content}</p>
      <div className='post-votes'>
        <button onClick={() => onUpvote(post.id)} className='post-upvote'>👆</button>
        <button onClick={() => onDownvote(post.id)} className='post-downvote'>👇</button>
        <p>{post.upvotes - post.downvotes}</p>
      </div>
      <button onClick={() => onDelete(post.id)} className='post-delete'>Delete Post</button>
      <button onClick={() => document.getElementById("comments-"+post.id).style.display="block"} className='show-comments'>Show comments</button>
      <div className='comments' id={"comments-"+post.id} style={{display: "none"}}>
        <CommentForm
          onAddComment={addComment}
          postId={post.id}
        />
        <CommentList
          comments={comments}
          onUpvote={upvoteComment}
          onDownvote={downvoteComment}
          onDelete={deleteComment}
        />
      </div>
    </div>
  )
}

export default Post