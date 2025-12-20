import React, { useState } from "react";
import { CommentLogo, NotificationsLogo, UnlikeLogo } from "../../assests/logos";
import "../../styles/FeedFooter.css";

function FeedFooter({ initialLikes = 0, commentCount = 0 }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(initialLikes);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
  };

  return (
    <div className="feed-footer">
      <div className="feed-footer-icons">
        <button className="icon-button" onClick={handleLike} aria-label="like">
          {liked ? <UnlikeLogo /> : <NotificationsLogo />}
        </button>
        <button className="icon-button" aria-label="comment">
          <CommentLogo />
        </button>
      </div>

      <p className="likes-text">{likes} likes · {commentCount} comments</p>

      <div className="comment-box">
        <input
          type="text"
          placeholder="Add a comment..."
          className="comment-input"
        />
        <button className="comment-post-btn">Post</button>
      </div>
    </div>
  );
}

export default FeedFooter;
