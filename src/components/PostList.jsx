import React from 'react'
import Post from './Post'

function PostList({ posts, onUpvote, onDownvote, onDelete }) {

    return (
        <div className="post-list">
            {posts.map(post =>
            (
                <Post
                    key={post.id}
                    post={post}
                    onUpvote={onUpvote}
                    onDownvote={onDownvote}
                    onDelete={onDelete}
                />
            )
            )}
        </div>
    )
}

export default PostList