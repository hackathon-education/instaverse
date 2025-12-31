import React from "react";
import "../../styles/FeedPost.css";

export default function FeedPost({
  img,
  username,
  avatar,
  content,
  createdAt,
  initialLikes,
  commentCount,
}) {
  return (
    <div className="feedpost-container">
      <div className="feedpost-header">
        <img className="feedpost-avatar" src={avatar} alt={username} />
        <div className="feedpost-user">
          <div className="user-name">{username}</div>
          <div className="post-date">
            {createdAt ? new Date(createdAt).toLocaleString() : ""}
          </div>
        </div>
      </div>

      <div className="feedpost-image-wrap">
        <img className="feedpost-image" src={img} alt={content?.slice(0, 20) || "post"} />
      </div>

      {/* week_0: 저장(북마크) 기능 제거 */}

      <div className="feedpost-content">
        <p>{content}</p>
        <div className="meta">
          <span>좋아요 {initialLikes ?? 0}</span>
          <span>댓글 {commentCount ?? 0}</span>
        </div>
      </div>
    </div>
  );
}
