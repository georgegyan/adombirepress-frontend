import React from 'react';
import './PostCard.css';

const PostCard = ({ post }) => {
  return (
    <article className="post-card">
      <div className="post-image">
        {post.featured_image ? (
          <img src={`http://localhost:8000${post.featured_image}`} alt={post.title} />
        ) : (
          <div className="post-image-placeholder">📝</div>
        )}
      </div>
      
      <div className="post-content">
        <div className="post-category">
          {post.category_name}
        </div>
        
        <h3 className="post-title">{post.title}</h3>
        
        <p className="post-excerpt">
          {post.excerpt || post.content.substring(0, 150)}...
        </p>
        
        <div className="post-meta">
          <span className="post-author">By {post.author_name}</span>
          <span className="post-date">
            {new Date(post.created_at).toLocaleDateString()}
          </span>
        </div>
        
        <div className="post-stats">
          <span className="likes">👍 {post.like_count || 0}</span>
          <span className="comments">💬 {post.comment_count || 0}</span>
        </div>
      </div>
    </article>
  );
};

export default PostCard;