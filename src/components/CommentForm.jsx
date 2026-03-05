import React, { useState } from 'react'

function CommentForm({ onAddComment, postId }) {

    const [content, setContent] = useState('')
    const [author, setAuthor] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        if (content.trim() === '') return;
        const newComment = {
            id: Date.now(),
            content: content,
            author: author,
            date: new Date().toLocaleString(),
            upvotes: 0,
            downvotes: 0
        }
        console.log(newComment)
        onAddComment(newComment);
        document.getElementById("comment-form-author").value = '';
        document.getElementById("comment-form-content").value = '';
        setAuthor(document.getElementById("comment-form-author").value)
        setContent(document.getElementById("comment-form-content").value)
    }

    return (
        <div>
            <button onClick={() => document.getElementById("comment-form"+postId).style.display="flex"} className='reply-button'>Reply to this post!</button>
            <form className='comment-form' style={{display: "none"}} id={'comment-form'+postId}  onSubmit={(event) => handleSubmit(event)}>
                <h3>Reply to this post :</h3>
                <br />
                <label className='comment-form-author-label'>Author :</label>
                <input id='comment-form-author' className='comment-form-author' onChange={(event) => setAuthor(event.target.value)} />
                <label className='comment-form-content-label'>Content :</label>
                <textarea
                    id='comment-form-content'
                    className='comment-form-content' onChange={(event) => setContent(event.target.value)}
                    rows='3'
                ></textarea>
                <button className='comment-form-submit' type='submit'>Submit !</button>
            </form>
        </div>
    )
}

export default CommentForm