import React from 'react'
import Comment from './Comment'

function CommentList({ comments, onUpvote, onDownvote, onDelete }) {

    return (
        <div className="commment-list">
            {comments.map(comment =>
            (
                <Comment
                    key={comment.id}
                    comment={comment}
                    onUpvote={onUpvote}
                    onDownvote={onDownvote}
                    onDelete={onDelete}
                />
            )
            )}
        </div>
    )
}

export default CommentList