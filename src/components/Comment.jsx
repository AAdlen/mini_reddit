import React, { useState } from 'react'

function Comment({ comment, onUpvote, onDownvote, onDelete }) {

  return (
    <div className="comment" id={comment.id}>
      <p className='comment-author'>{"@"+comment.author}</p>
      <p className="comment-content">{comment.content}</p>
      <div className='comment-votes'>
        <button onClick={() => onUpvote(comment.id)} className='comment-upvote'>👆</button>
        <button onClick={() => onDownvote(comment.id)} className='comment-downvote'>👇</button>
        <p>{comment.upvotes - comment.downvotes}</p>
      </div>
      <button onClick={() => onDelete(comment.id)} className='comment-delete'>Delete Comment</button>
    </div>
  )
}

export default Comment